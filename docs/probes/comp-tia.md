# CompTIA

## The exam version moves, and the code moves with it

CompTIA re-versions exams. A credential's code carries its version: SY0-701 is
Security+ V7, SY0-801 is Security+ V8, PT0-003 is PenTest+ V3, CS0-004 is
CySA+ V4, XK0-006 is Linux+ V8, N10-009 is Network+ V9, AT0-001 is
Automation Ops, CV0-004 is Cloud+. A bank written for the previous version is
on a retired exam, and the page says so in the version's own words.

The certification page carries the version, the code, the launch date, the
item count, the duration and the pass mark. The versioned page - the same
URL with /v3/ or /v4/ on the end - carries the objectives summary.

## The page renders client-side, but the facts are in the HTML

A plain fetch of the rendered text returns the navigation and little else.
The exam details are in the raw HTML, in the page's own data payload. Search
the raw HTML for "Passing score", "Length of test", "Number of questions" and
"Exam series code" and the facts are there.

## The pass mark is a scaled score, and the scale does not start at zero

"750 (on a scale of 100-900)" is the normal form. It is not a percentage of
the questions: 750 out of 900 is about 83%, but the vendor is not asking for
83% of the questions right. A bank that converts it to a percentage tells the
learner the wrong bar, so the contract records the number and the scale, and
the verdict measures against the reference mark and says so.

## Some exams are pass/fail with no score at all

SecurityX (CAS-005) publishes "pass/fail only; no scaled score". The
contract records no pass mark, the verdict uses the reference mark, and the
page says the vendor publishes none.

## A product line is not one exam

Security+ (SY0-701, retiring, and SY0-801) and SecurityX (CAS-005) are three
credentials with three different blueprints. A+ is two examinations, 220-1201
Core 1 and 220-1202 Core 2, with different weights for each, and the
credential is worthless unless both are taken from the same version.
