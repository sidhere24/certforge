// The verdict.
//
// A score out of forty does not answer the question a candidate actually has,
// which is "am I ready to sit this?". The vendors publish a pass mark, so
// the score is measured against THAT, and it is broken down by the exam's own
// domains, because a candidate who is weak in one domain can fix it in an
// evening and a candidate who is weak in all of them cannot.
//
// Three things live here:
//
//   1. the pass mark, per vendor, and whether the vendor publishes one;
//   2. the per-domain breakdown of a mock attempt;
//   3. the verdict itself - ready, close, or not yet - and what to do.
//
// The rule that the money depends on: a "ready" verdict is a claim about a
// person, so it is only issued from a timed, blueprint-weighted mock and only
// when the score is at or above the vendor's own mark. It is not a badge for
// having logged in.

import { all, get } from './db.js';
import { isAnswerRight } from './scoring.js';

// The vendors whose published pass mark is a percentage of the questions.
const PERCENT_SCALE = new Set([
  'CompTIA', 'Oracle', 'SAP', 'Databricks', 'PeopleCert', 'Red Hat',
  'Kubernetes', 'Salesforce', 'ServiceNow',
]);

// The vendors whose published pass mark is a scaled score out of 1000.
const SCALED_1000 = new Set(['Microsoft', 'AWS', 'Cisco', 'Snowflake']);

// The vendors that do not publish a pass mark at all. A reference mark is used
// for the verdict, and the page says so in words.
const NOT_PUBLISHED = new Set(['Google Cloud', 'HashiCorp']);

const REFERENCE_PASS = 70;

// The pass mark for one exam, as a percentage of the questions.
//
// `published` says whether the vendor publishes the number. `note` says what
// the number means, so the page can be honest about it.
export function passMark(exam) {
  const vendor = String(exam?.vendor || '').trim();
  const raw = Number(exam?.passing_score);
  const scale = Number(exam?.passing_scale);
  const items = Number(exam?.item_count);

  // A mark that is out of the questions themselves is a percentage of the
  // paper: PRINCE2 Foundation is 36 marks out of 60 questions, and 36 of 60
  // questions right is 60%. That is not a scaled score, and treating it as one
  // would measure the candidate against a 70% reference when the vendor's bar
  // is 60%.
  if (Number.isFinite(scale) && scale > 0 && scale === items && Number.isFinite(raw)) {
    return {
      pct: Math.round((raw / scale) * 1000) / 10,
      published: true,
      note: `The vendor scores the exam out of ${scale} marks and the pass mark is ${raw} - ${Math.round((raw / scale) * 100)}% of the paper.`,
      source: raw,
    };
  }

  // The exam's own recorded scale wins: it came from the vendor's published
  // number, and it settles the cases where a vendor's rule of thumb (a
  // scaled score out of 1000, or a percentage) is not the same thing.
  //
  // A scale of 1000 is treated as proportional, because that is how those
  // vendors' marks are read and what our banks are built against: 700 out of
  // 1000 is a 70% bar. A scale that is not 1000 is a raw scaled score - the
  // 750 out of 900 that CompTIA publishes, for instance - and a scaled score
  // is not a percentage of the questions. Converting it would tell a learner
  // they need 83% when the real bar is nearer 72%, so it is reported as the
  // vendor states it and the verdict falls back to the reference mark.
  if (Number.isFinite(scale) && scale === 1000 && Number.isFinite(raw)) {
    return {
      pct: Math.round((raw / scale) * 1000) / 10,
      published: true,
      note: `The vendor scores the exam out of ${scale} and the pass mark is ${raw}.`,
      source: raw,
    };
  }
  if (Number.isFinite(scale) && scale > 0 && Number.isFinite(raw)) {
    return {
      pct: REFERENCE_PASS,
      published: true,
      note: `The vendor scores the exam out of ${scale} and the pass mark is ${raw}. That is a scaled score, not a percentage of the questions, so the verdict is measured against the ${REFERENCE_PASS}% reference mark.`,
      source: raw,
    };
  }
  if (!Number.isFinite(raw) || raw <= 0) {
    return { pct: REFERENCE_PASS, published: false, note: 'This exam does not publish a pass mark, so the verdict uses the 70% mark most certification exams are set against.', source: null };
  }
  if (SCALED_1000.has(vendor)) {
    return {
      pct: Math.round((raw / 10) * 10) / 10,
      published: true,
      note: `The vendor scores the exam out of 1000 and the pass mark is ${raw}.`,
      source: raw,
    };
  }
  if (PERCENT_SCALE.has(vendor)) {
    return {
      pct: raw,
      published: true,
      note: `The vendor's pass mark is ${raw}% of the questions.`,
      source: raw,
    };
  }
  if (NOT_PUBLISHED.has(vendor)) {
    return {
      pct: REFERENCE_PASS,
      published: false,
      note: 'This vendor does not publish a pass mark, so the verdict uses the 70% mark.',
      source: null,
    };
  }
  return {
    pct: raw > 100 ? Math.round((raw / 10) * 10) / 10 : raw,
    published: false,
    note: 'The pass mark for this exam is not published, so the verdict uses the score as published.',
    source: raw,
  };
}

// The exam's own domains and their weights, as the draw uses them.
export function examBlueprint(examId) {
  const rows = all('SELECT label, weight, sections FROM exam_domains WHERE exam_id = ? ORDER BY position', examId);
  const out = [];
  for (const r of rows) {
    const share = weightShare(r.weight);
    out.push({ label: r.label, weight: r.weight, share, sections: JSON.parse(r.sections || '[]') });
  }
  return out;
}

// A weight like "20-25%" or "15" becomes a number to draw with.
export function weightShare(weight) {
  const m = String(weight || '').match(/(\d+)\s*(?:-\s*(\d+))?\s*%?/);
  if (!m) return null;
  const lo = Number(m[1]);
  const hi = m[2] ? Number(m[2]) : lo;
  return (lo + hi) / 2 / 100;
}

// The per-domain breakdown of a mock attempt.
//
// `answers` is the stored attempt: each entry has a questionId and whether
// it was right. `topics` maps a question id to its domain.
export function domainBreakdown({ examId, answers, topics }) {
  const blueprint = examBlueprint(examId);
  const byLabel = new Map(blueprint.map((d) => [d.label, { ...d, correct: 0, total: 0 }]));
  const unplaced = { label: 'Not in a domain', weight: null, share: null, correct: 0, total: 0 };

  for (const a of answers || []) {
    const t = topics?.get?.(a.questionId) || topics?.[a.questionId];
    const label = t?.domainLabel || null;
    const row = label && byLabel.has(label) ? byLabel.get(label) : unplaced;
    row.total += 1;
    // The same rule the scoring uses: a multiple-response item is right only
    // when the selected set is exactly right.
    if (isAnswerRight(a, a.chosen)) row.correct += 1;
  }

  const rows = [...byLabel.values()].filter((d) => d.total > 0);
  if (unplaced.total) rows.push(unplaced);
  return rows.map((d) => {
    const pct = d.total ? Math.round((d.correct / d.total) * 100) : 0;
    return {
      ...d,
      pct,
      gap: null,
      // The number that is actually actionable: how many more questions in
      // this domain have to be right to reach the pass mark. "67%" is a
      // percentage; "2 more right in Domain 2" is a piece of work.
      questionsToPass: null,
    };
  });
}

// The verdict.
//
// Ready: at or above the vendor's mark.
// Close: within ten points of it - in a forty question mock that is one
// question either way.
// Not yet: below that, and the work is named.
export function readinessVerdict({ pct, passPct, domains }) {
  const rounded = Math.round(pct);
  const gap = Math.round((rounded - passPct) * 10) / 10;
  const list = [...(domains || [])].sort((a, b) => a.pct - b.pct);
  // The actionable number. A domain score is a percentage of a handful of
  // questions - five to nine items in a forty question mock - so "67%" reads
  // as a measurement when it is really a coin toss. "Two more right and this
  // domain is over the mark" is the thing a learner can act on, and it is
  // true of the same five to nine questions.
  const withPlan = list.map((d) => {
    const needed = d.total ? Math.ceil((passPct / 100) * d.total) : 0;
    return { ...d, questionsToPass: Math.max(0, needed - d.correct) };
  });
  // Weak domains carry the plan too: the verdict page prints
  // "N more right" beside each one, and filtering the pre-plan list left
  // that number undefined, so every short domain claimed to be over the mark.
  const weak = withPlan.filter((d) => d.pct < passPct);

  if (rounded >= passPct) {
    return {
      level: 'ready',
      headline: 'Ready to book',
      gap,
      passPct,
      weak,
      plan: withPlan,
      detail: `You scored ${rounded}% against a pass mark of ${passPct}%.`,
      action: 'Book the exam',
    };
  }
  if (rounded >= passPct - 10) {
    return {
      level: 'close',
      headline: 'Close',
      gap,
      passPct,
      weak,
      plan: withPlan,
      detail: `You scored ${rounded}% against a pass mark of ${passPct}% - ${Math.abs(gap)} points short, which is about one question in forty.`,
      action: weak.length ? `Fix ${weak[0].label}` : 'Practise again',
    };
  }
  return {
    level: 'not-yet',
    headline: 'Not yet',
    gap,
    passPct,
    weak,
    plan: withPlan,
    detail: `You scored ${rounded}% against a pass mark of ${passPct}% - ${Math.abs(gap)} points short.`,
    action: weak.length ? `Start with ${weak[0].label}` : 'Practise again',
  };
}

// The learner's best mock for an exam, and the verdict that goes with it.
export function bestMock(userId, examId) {
  const row = get(
    `SELECT * FROM practice_attempts
      WHERE user_id = ? AND exam_id = ? AND kind = 'mock'
      ORDER BY (CAST(score AS REAL) / NULLIF(total, 0)) DESC, id DESC LIMIT 1`,
    userId, examId,
  );
  if (!row) return null;
  const answers = JSON.parse(row.answers || '[]');
  return { attempt: row, answers, pct: row.total ? (row.score / row.total) * 100 : 0 };
}

// The readiness probability, with a confidence band.
//
// A categorical verdict ("close") hides how close. Leaders (AMBOSS, Blueprint,
// Pocket Prep) give a number: "82% likely to pass, give or take 6". This turns
// the mock history into that number from three signals the research names:
//
//   recency       - a mock from last week counts for more than one from three
//                   months ago; the most recent sitting anchors the estimate.
//   consistency   - a learner who scores 70/72/71 is a surer thing than one who
//                   scores 55/85/60; the spread sets the width of the band.
//   domain balance- a score carried by one strong domain while another is far
//                   below the mark is less safe than an even spread, so the
//                   weakest domain pulls the probability down.
//
// The maths is deliberately simple and explainable - a recency-weighted mean,
// a spread-based band, and a logistic squash to a 0-100 probability - because a
// number a learner cannot see the reasoning behind is no better than the
// verdict it replaced. Honest about a single sitting: with one mock the band is
// wide and the copy says the estimate is provisional.
export function readinessProbability({ history, passPct, domains }) {
  const rows = Array.isArray(history) ? history.filter((h) => h && h.total > 0) : [];
  if (!rows.length) return null;

  // Recency-weighted mean of the percentage scores, newest first. The weight
  // halves roughly every three sittings, so the latest mock dominates without
  // erasing the trend.
  const pcts = rows.map((h) => (h.score / h.total) * 100);
  let weightSum = 0;
  let weighted = 0;
  const decay = 0.7;
  pcts.forEach((p, i) => {
    const w = Math.pow(decay, i);
    weightSum += w;
    weighted += p * w;
  });
  const mean = weighted / weightSum;

  // Consistency: the standard deviation of the recent scores. A single sitting
  // has no spread, so it is treated as the widest uncertainty.
  let spread;
  if (pcts.length < 2) {
    spread = 12;
  } else {
    const variance = pcts.reduce((a, p) => a + (p - mean) * (p - mean), 0) / pcts.length;
    spread = Math.sqrt(variance);
  }

  // Domain balance: the weakest domain relative to the mark. A domain far below
  // the bar is the thing most likely to fail the real exam, so it drags the
  // estimate toward it in proportion to how far short it is.
  let balancePenalty = 0;
  const list = Array.isArray(domains) ? domains.filter((d) => d && Number.isFinite(d.pct)) : [];
  if (list.length) {
    const weakest = list.reduce((a, b) => (a.pct <= b.pct ? a : b));
    balancePenalty = Math.max(0, passPct - weakest.pct) * 0.35;
  }
  const estimate = Math.max(0, Math.min(100, mean - balancePenalty));

  // The band widens with the spread and with a thin history. 95%-ish: about two
  // standard errors, floored so a single mock still shows a visible range.
  const sampleFactor = pcts.length < 2 ? 1 : 1 / Math.sqrt(pcts.length);
  const band = Math.max(4, Math.round(spread * 1.96 * sampleFactor));
  const low = Math.max(0, Math.round(estimate - band));
  const high = Math.min(100, Math.round(estimate + band));

  // Logistic squash: how far the estimate sits above the mark, scaled by the
  // spread (a sure thing and a coin-toss should not read the same). 50% at the
  // mark, rising as the estimate clears it.
  const scale = Math.max(6, spread);
  const probability = Math.round((1 / (1 + Math.exp(-(estimate - passPct) / scale))) * 100);

  return {
    probability,
    low,
    high,
    estimate: Math.round(estimate),
    passPct,
    spread: Math.round(spread),
    sittings: pcts.length,
    provisional: pcts.length < 2,
    weakestDomain: list.length
      ? list.reduce((a, b) => (a.pct <= b.pct ? a : b)).label
      : null,
  };
}
