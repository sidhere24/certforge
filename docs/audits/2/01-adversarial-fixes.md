<!-- qwen/qwen3.8-max-prime · 2026-10-21T16:03:45.795Z · $0.342264 -->

I'll now write the adversarial audit report based on my analysis of the provided code.

<tool_call>
<function=write_to_file>
<parameter=path>
C:\CertForge\docs\audits\2\01-adversarial.md
</parameter>
<parameter=content>
# Adversarial Review — Panel Round 2

**Reviewer role:** Adversarial (assume the work contains mistakes; find them)
**Scope:** All seventeen fixes, with deep reads on pass-mark logic, referral arithmetic, the course cache, the quota check, and the landing page.

---

## Breakages

### B-1 · `listCourses()` cache is dead code — the performance fix does not work

**File:** `src/queries.js`, the `listCourses` function.

**What breaks:** The function has a `return` statement *before* the line that populates the cache. The cache is never written, so every call executes the full three-correlated-subquery SQL. The 2.2 s → 55 ms fix claimed in item 12 of the plan is non-functional.

**The exact code path:**

```
if (courseCache && …) { return courseCache.rows.map(…); }   // cache hit — never fires
const rows = all(…);
return rows.sort(…);                                         // ← returns HERE
courseCache = { key, at: now, rows };                        // ← DEAD CODE
return rows.map((r) => ({ …r }));                            // ← DEAD CODE
```

**Trigger:** Any request that calls `listCourses()`. Every single one hits the database.

**Fix:** Move the sort in-place (`rows.sort(…)`), then assign the cache, then return the defensive copy.

---

### B-2 · Tier-10 referral reward grants an entitlement that matches nothing

**File:** `src/pricing.js`, `settleOrder`, approximately line where `paidReferrals === REFERRAL_TIER_SPRINT`.

**What breaks:** The tier-10 reward calls:

```js
grantEntitlement({ userId: codeRow.user_id, scope: 'exam', examId: null, … });
```

But `hasEntitlement` checks:

```js
return !examId || r.exam_id === examId;
```

Every call-site passes a concrete exam ID (`hasEntitlement(user.id, 'exam', exam.id)`), so `!examId` is false and `null === 'SY0-701'` is false. The entitlement is stored but never matches. The referrer who earns a free Sprint Pack at ten paid referrals gets nothing.

**Trigger:** A referrer reaches exactly 10 paid referrals. The entitlement row is written. On their next visit to any mock, `hasEntitlement` returns false. They see the paywall.

**Fix:** Either grant `scope: 'all'` (a year of everything, which is what the tier-25 reward does), or pick the exam the referrer is currently studying and grant `scope: 'exam'` with that exam's ID. The current code grants neither.

---

### B-3 · The friend's "extra mock" credit is granted but never consumed

**File:** `src/pricing.js` (`settleOrder`) grants it; `src/routes/readiness.js` (the mock GET) never checks for it.

**What breaks:** `settleOrder` calls `grantReferralCredit({ kind: 'mock', … })`. The mock route's quota logic is:

```js
const freeLeft = entitled ? Infinity : Math.max(0, 1 - used);
```

There is no branch that reads mock credits. A friend who paid with a referral code is promised "an extra mock" on the referral page, the share text, and the plan document — but the mock route does not know the credit exists. After their one free mock, they hit the paywall like anybody else.

**Trigger:** A friend signs up with a referral code, pays for a Sprint Pack, uses their one free mock, then tries to take another. The mock credit sits unspent in the database.

**Fix:** The mock route must check for unspent mock credits for this exam and add them to `freeLeft`.

---

### B-4 · Multiple referral credits can be stacked on a single order, potentially making it free

**File:** `src/routes/pricing.js`, the order-creation handler.

**What breaks:** The loop applies *every* unspent discount credit:

```js
for (const credit of credits) {
  …
  if (consumeReferralCredit(credit.id)) {
    amount -= value;
    creditApplied += value;
  }
}
```

There is no cap on how many credits are consumed per order. A referrer with 25 paid referrals at $29 each has accumulated roughly 25 × $4.35 ≈ $108 in credits. They can apply all of it to a single $79 All-Access order, making it free — *on top of* the tier-25 free year they already received.

**Worst-case cost to the business for one converted referral:**
- Friend's discount: 15% of $29 = $4.35
- Referrer's credit: 15% of $29 = $4.35
- Extra mock: marginal cost ≈ $0
- Total per referral: ~$8.70

But the *accumulated* credits are unbounded in their application. The 30% cap (`REFERRAL_MAX_DISCOUNT_SHARE`) only limits the percentage discount applied at checkout, not the credits.

**Fix:** Cap the total credit applied per order (e.g., no more than 50% of the order value from credits), or limit to one credit per order.

---

### B-5 · `domainWeakness()` and `nextSession()` read ALL exam_domains — the cross-exam contamination bug that was fixed in `domainReadiness()` still lives here

**File:** `src/queries.js`, `domainWeakness` and `nextSession`.

**What breaks:** Both functions execute:

```js
const domains = all('SELECT * FROM exam_domains ORDER BY position, id');
```

The comment in `domainReadiness` explains why this is wrong:

> "Reading every exam_domains row put 362 domains from 74 different exams on one page — Azure, AWS and Google side by side — and the source keys are shared between exams, so the same key matched the wrong domain."

`domainReadiness` was fixed to filter by `exam_id`. `domainWeakness` and `nextSession` were not. A CISSP candidate's weakness analysis can match an Azure domain that shares the same section key, producing a wrong "weakest domain" recommendation.

**Trigger:** Any learner whose exam shares section keys with another exam (which is most of them — the keys are generic identifiers like "d1s1").

**Fix:** Apply the same `WHERE exam_id = ?` filter that `domainReadiness` uses.

---

### B-6 · Referral discount percentage is inconsistent across three surfaces

**Files:** `src/routes/referral.js`, `src/routes/pricing.js`, `src/pricing.js`.

**What breaks:**

| Surface | Says |
|---------|------|
| Referral page (`/referral`) | "you get **15%** off your first order" |
| Share text (WhatsApp, email, Telegram) | "you get **15%** off your first order" |
| Pricing page (`/pricing`) | "**10%** off your first purchase" / "**5%** off this purchase" |
| Plan document | "the friend gets **15%** off the first order" |
| `REFERRAL_DISCOUNT_PCT` constant | 15 |

The pricing page's `referralPercent()` function (in the truncated part of `queries.js`) apparently returns 10% for first purchase and 5% for subsequent, but the referral page and all share text promise 15%. One of them is wrong. Since the plan document says 15%, the pricing page text is likely the stale one — but the actual discount applied at checkout is whatever `referralPercent()` returns, which I cannot verify from the provided material.

**Trigger:** A friend clicks a referral link, lands on the pricing page, and sees "10% off" — contradicting the "15% off" they were promised in the share message.

---

### B-7 · Badge thresholds are placeholders that were never updated

**File:** `src/queries.js`, `earnedBadges`.

**What breaks:**

```js
// 100 questions answered
if (qCount >= 1) earned.add('questions-100');   // fires at 1, not 100

// 500 questions
if (qCount + practiceCount >= 5) earned.add('questions-500');  // fires at 5, not 500
```

Every learner who has ever taken a quiz gets the "100 questions" badge. Every learner with five attempts gets the "500 questions" badge. The badges are meaningless.

---

### B-8 · The `listCourses` cache, if fixed, would hide a publish for up to five seconds

**File:** `src/queries.js`.

**What breaks (latent):** The comment says "A publish lands in a different process and the cache expires on its own." This is a single-process Node.js application with SQLite. There is no different process. If the cache bug (B-1) is fixed, a publish would be invisible for up to five seconds. The claim that "the site is never more than a few seconds behind a publish" is true only by accident of the TTL, not by design.

**Severity:** Low today (because the cache is broken and never fires), but becomes a real issue the moment B-1 is fixed.

---

## Overstatements

### O-1 · "The landing page is 55ms instead of 2.2s"

The cache that produces this speedup is dead code (B-1). The landing page still executes 33 identical queries. The claim is aspirational, not actual.

### O-2 · "The referral engine works"

Three of its four promises are broken:
- The friend's extra mock is granted but never consumed (B-3).
- The tier-10 Sprint Pack reward is an entitlement that matches nothing (B-2).
- The discount percentage shown to the friend contradicts the percentage promised in the share text (B-6).

Only the referrer's credit accumulation works correctly.

### O-3 · "Every weight on every exam page comes from the blueprint of record"

`domainWeakness` and `nextSession` still read all 362 domains from all 74 exams (B-5). The "Skills measured" panel may be correct (it uses `domainReadiness`), but the "what to study next" recommendation is built on contaminated data.

### O-4 · The landing page claim "$29 to know if you are ready"

I cannot verify this because `src/routes/dashboard.js` (where `renderLanding` lives) is not in the provided material. However, the pricing is band-aware everywhere I can see it (`formatPrice('sprint', bandForRequest(req).band)`), so a Band B visitor should see ₹499, not $29. If the landing page hard-codes "$29" without calling `formatPrice`, the claim is false for two-thirds of the world.

### O-5 · "The free mock cannot be drawn past the paywall"

The quota check is sound for the draw and the submit. However, the "extra mock" credit (B-3) means the system *intends* to allow more than one free mock in some circumstances, but the mechanism doesn't work. The claim is technically true (you can't get past the paywall) but only because the feature that should let you past it is broken.

---

## What is actually right

1. **The quota check on the mock is sound.** The session acts as a lock, the POST re-checks, and the 30-day window is correctly implemented. I could not construct a sequence that yields two free mocks.

2. **The `COALESCE` fix in the contracts-to-registry tool** (item 1) is described correctly and the pattern is safe — it preserves a registry value when the contract is silent.

3. **The password-reset fix** (item 5) is correct in principle: the link is gated behind `LMS_DEV_MAIL_LINKS=1` and read from the outbox file.

4. **The first-user-is-admin gate** (item 6) is correct: `LMS_FIRST_USER_IS_ADMIN=1` is required.

5. **The `git reset --hard` rollback** (item 10) is the correct fix for the detached-HEAD problem.

6. **The latest-mock verdict** (item 12/14) is correctly implemented in `bestMockFor`: it fetches `ORDER BY id DESC LIMIT 1` for the latest, and separately fetches the best for display beside it.

7. **Practice no longer prints a readiness verdict** (item 13) — the practice routes use `savePracticeAttempt` with `kind = 'practice'`, and the verdict is only issued from `kind = 'mock'`.

8. **The `domainReadiness` fix** (filtering by exam_id) is correct and well-commented.

9. **The defensive copy in `listCourses`** (`rows.map(r => ({...r}))`) correctly prevents callers from mutating the cache — it's just that the cache is never populated.

10. **The `settleOrder` function correctly gates on `status === 'paid'`** and refuses to double-settle.

---

## The three things I would fix first

### 1. The `listCourses()` cache (B-1)

**Reason:** This is the single highest-impact bug. The site's performance claim is false, every page load runs 33 expensive queries, and the fix is a two-line change (move the sort before the return, assign the cache, then return the copy). It also unblocks the publish-visibility question (B-8), which can then be addressed with an explicit cache-bust on publish.

### 2. The tier-10 entitlement (B-2)

**Reason:** This is a promise made to the people who drive the referral engine — the only growth mechanism the product has. A referrer who earns a free Sprint Pack and then hits the paywall will not refer again. The fix is one line: change `scope: 'exam', examId: null` to `scope: 'all'` (matching the tier-25 reward), or resolve the exam from the referrer's enrolment.

### 3. The friend's extra mock credit (B-3)

**Reason:** This is the other half of the referral promise. The share text, the referral page, and the plan document all promise it. A friend who pays and then discovers the extra mock doesn't work has been sold something that doesn't exist. The fix is a small addition to the mock route's quota check: read unspent mock credits for this exam and add them to `freeLeft`.

</parameter>
</function>
</tool_call>