// The public exam resource pages: one intent per page, answered from data.
//
// A course page is for somebody who has chosen an exam. These pages are for
// somebody who has typed a question into a search engine - "sc-300 passing
// score", later "sc-300 blueprint" - and wants one fact, with the source of the
// fact, before they decide whether the course is for them. So each page answers
// its one question first, then explains what the number does and does not mean,
// and only then points at the course.
//
// Three rules keep these pages honest:
//
//   1. Every number comes from the exam row or the exam contract. A figure the
//      vendor did not publish is left out, never estimated.
//   2. The page says whose number it is. A scaled score is not a percentage of
//      the questions, and a page that blurs the two would make a learner plan
//      against the wrong target.
//   3. A page with nothing but a template stays out of the index. The sitemap
//      lists only exams whose course is indexable AND whose pass mark is
//      published (indexableExamCodes in the public-exam read model).

import { courseIsIndexable, examByCode, getCourseByExamId, indexableExamCodes, listExams } from '../queries.js';
import { contractFor } from '../contracts.js';
import { passMark } from '../readiness.js';
import { escapeHtml, sendHtml } from '../util.js';
import { layout } from '../views.js';
import { honestLine } from '../components.js';
import { baseUrl, pageMeta } from './seo.js';

function factRow(label, valueHtml) {
  return `<div class="panel-row"><span class="muted">${escapeHtml(label)}</span><span class="mono">${valueHtml}</span></div>`;
}

// One source for the visible FAQ and its structured data, so the markup can
// never promise a rich result the reader cannot see.
function faqJsonLd(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

function faqBlock(faqs) {
  return `<section class="panel">
    <h2>Questions people ask</h2>
    ${faqs.map(({ q, a }) => `<details class="faq-item">
      <summary>${escapeHtml(q)}</summary>
      <p>${escapeHtml(a)}</p>
    </details>`).join('\n')}
  </section>`;
}

export function registerExamPageRoutes(router) {
  router.get('/exams/:code/passing-score', (req, res, { params }) => {
    const exam = examByCode(params.code);
    if (!exam) {
      return sendHtml(res, layout({
        title: 'Exam not found',
        user: null,
        active: 'library',
        content: '<div class="empty"><h1>Exam not found</h1><p class="muted">That exam code is not in the catalogue.</p><a class="btn btn-primary" href="/catalog">Browse the catalogue</a></div>',
      }), 404);
    }

    const code = String(exam.short_code || exam.id).toUpperCase();
    const course = getCourseByExamId(exam.id);
    const contract = contractFor(exam.id);
    const mark = passMark(exam);

    // The same rule as the sitemap: a page is indexable when the course behind
    // it is, the exam is current, and there is a published pass mark to answer
    // the question in the title.
    const indexable = !!course
      && (exam.status == null || exam.status === 'current')
      && courseIsIndexable(course.id)
      && mark.published;

    const items = Number(exam.item_count) || Number(contract?.logistics?.items) || null;
    const minutes = Number(contract?.logistics?.minutes) || null;
    const scale = Number(exam.passing_scale) || Number(contract?.logistics?.scale) || null;
    const itemTypes = Array.isArray(contract?.logistics?.itemTypes) ? contract.logistics.itemTypes : [];
    const vendorUrl = contract?.examUrl || contract?.sources?.studyGuide || '';
    const domains = Array.isArray(contract?.domains) ? contract.domains.filter((d) => d && d.name) : [];

    // --- the short answer ----------------------------------------------------
    const shortAnswer = mark.published
      ? `<p class="lead">${escapeHtml(mark.note)}</p>
         ${scale === 1000 ? '<p class="muted">On a 1,000-point scale that is a 70% bar. It is not 70% of the questions - vendors scale the raw result, so one hard item can be worth more than one easy one.</p>' : ''}`
      : `<p class="lead">CertForge does not hold a published pass mark for the ${escapeHtml(code)} exam.</p>
         <p class="muted">Vendors that publish one state it in their exam guide (linked below where we have it). CertForge's practice verdict then measures you against the 70% reference mark most certification exams are set against, and says so on the result.</p>`;

    // --- the facts we actually hold -----------------------------------------
    const rows = [factRow('Exam', `${escapeHtml(code)} - ${escapeHtml(exam.name || '')}`)];
    if (exam.vendor) rows.push(factRow('Vendor', escapeHtml(exam.vendor)));
    if (items) rows.push(factRow('Items on the exam', String(items)));
    if (minutes) rows.push(factRow('Time allowed', `${minutes} minutes`));
    if (itemTypes.length) rows.push(factRow('Item types', escapeHtml(itemTypes.join(', '))));
    if (mark.source != null) rows.push(factRow('Pass mark', escapeHtml(String(mark.source))));
    if (scale) rows.push(factRow('Score scale', String(scale)));
    if (vendorUrl) {
      rows.push(factRow('Official exam page', `<a href="${escapeHtml(vendorUrl)}" rel="noopener">${escapeHtml(vendorUrl.replace(/^https?:\/\//, ''))}</a>`));
    }

    // --- where the marks are ------------------------------------------------
    const domainBlock = domains.length
      ? `<section class="panel">
          <h2>Where the marks are</h2>
          <p class="muted small">The examining body's own domain names and weights. The weights matter more than the names: they are how you decide which domain gets your hours.</p>
          ${domains.map((d) => `<div class="panel-row">
            <span>${escapeHtml(d.name)}</span>
            <span class="mono">${escapeHtml(String(d.weight || 'weight not published'))}</span>
          </div>`).join('\n')}
        </section>`
      : '';

    // --- the FAQ -------------------------------------------------------------
    const faqs = [];
    faqs.push({
      q: `What is the passing score for the ${code} exam?`,
      a: mark.published
        ? mark.note
        : `CertForge does not hold a published pass mark for ${code}. Where a vendor publishes one, it is in the vendor's own exam guide, and CertForge's practice verdict uses the 70% reference mark when there is no published number.`,
    });
    if (scale) {
      faqs.push({
        q: `Is the ${code} exam scored on a scale?`,
        a: `The ${code} result is reported on a scale of ${scale}. A scaled score is not a percentage of the questions answered correctly: the vendor maps the raw result onto the scale, so the same number of correct answers can land differently across exam versions.`,
      });
    }
    if (items) {
      faqs.push({
        q: `How many questions are on the ${code} exam?`,
        a: `The vendor's published figure is ${items} items. Item counts can shift slightly between versions of an exam, so treat it as the shape of the sitting rather than a guarantee.`,
      });
    }
    if (minutes) {
      faqs.push({
        q: `How long is the ${code} exam?`,
        a: `${minutes} minutes, as the vendor publishes it. That is roughly ${Math.round(minutes / Math.max(1, items || 50))} minute(s) per item if the published item count holds.`,
      });
    }
    faqs.push({
      q: `How does CertForge score ${code} practice?`,
      a: 'CertForge practice and mock exams show the percentage of questions answered correctly. When the vendor publishes a pass mark on a percentage scale, the readiness verdict compares your result against it; otherwise it uses a 70% reference mark and says so. It is a study guide, not a prediction of your official score.',
    });

    // --- other passing scores from the same vendor ---------------------------
    // The pages are the entry point for exam-code searches, so they have to
    // link to each other: an orphan page is one a crawler finds once and never
    // comes back to. Only pages the sitemap also lists are offered.
    const indexableCodes = (() => {
      try { return new Set(indexableExamCodes()); } catch { return new Set(); }
    })();
    const related = listExams()
      .filter((e) => e.id !== exam.id
        && String(e.vendor || '') === String(exam.vendor || '')
        && e.short_code && indexableCodes.has(String(e.short_code)))
      .slice(0, 8);
    const relatedBlock = related.length ? `
      <section class="panel">
        <h2>More ${escapeHtml(exam.vendor || '')} passing scores</h2>
        <div class="chip-row">
          ${related.map((e) => `<a class="chip" href="/exams/${encodeURIComponent(e.short_code)}/passing-score">${escapeHtml(e.short_code)}</a>`).join('\n')}
        </div>
      </section>` : '';

    // --- the course hook -----------------------------------------------------
    const courseUrl = course ? `/courses/${encodeURIComponent(course.slug)}` : '/catalog';
    const courseTitle = course ? course.title : 'the catalogue';

    const content = `
      <div class="breadcrumb">
        <a href="/catalog">Catalogue</a> /
        <a href="${escapeHtml(courseUrl)}">${escapeHtml(courseTitle)}</a> /
        <span>Passing score</span>
      </div>
      <h1>${escapeHtml(code)} passing score</h1>
      <p class="muted">${escapeHtml(exam.name || '')}${exam.vendor ? ` · ${escapeHtml(exam.vendor)}` : ''}</p>

      <section class="panel" id="short-answer">
        <h2>The short answer</h2>
        ${shortAnswer}
      </section>

      <section class="panel">
        <h2>The exam at a glance</h2>
        ${rows.join('\n')}
        <p class="muted small">These figures come from the examining body's published exam page and study guide, read into CertForge's exam contracts. A figure the vendor does not publish is left out rather than guessed.</p>
      </section>

      ${domainBlock}
      ${relatedBlock}

      <section class="panel">
        <h2>What the number does and does not mean</h2>
        <p>A pass mark is a bar, not a percentage of the paper. Vendors report a scaled score because two versions of an exam are never equally hard; the scale is how a 700 on one day means the same thing as a 700 on another. That is also why "I got 70% of the questions" and "I scored 700 out of 1,000" are different claims.</p>
        <p>On CertForge, a multiple-response item is marked right only when every correct option is selected and no wrong one is - the same all-or-nothing rule the vendors use, with no partial credit. Your practice percentage is a study signal. Your official score comes from the vendor and nowhere else.</p>
      </section>

      <section class="panel">
        <h2>Study for it, free</h2>
        <p>Every lesson and practice question for ${escapeHtml(code)} is free to study. The paid layer is the timed mock and the readiness verdict, not the knowledge.</p>
        <div class="quiz-actions">
          <a class="btn btn-primary" href="${escapeHtml(courseUrl)}">Study ${escapeHtml(code)} free</a>
          <a class="btn btn-ghost" href="/readiness">How the verdict works</a>
          <a class="btn btn-ghost" href="/pricing">Pricing</a>
        </div>
      </section>

      ${faqBlock(faqs)}
      ${honestLine()}`;

    sendHtml(res, layout({
      title: `${code} passing score`,
      user: null,
      active: 'library',
      content,
      meta: pageMeta(req, {
        path: `/exams/${encodeURIComponent(code)}/passing-score`,
        description: `What you need to pass ${code} (${exam.name || 'certification'}): the vendor's published pass mark, the exam format and where the marks are.`,
        robots: indexable ? 'index,follow' : 'noindex,follow',
        jsonLd: [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl(req)}/` },
              { '@type': 'ListItem', position: 2, name: 'Catalogue', item: `${baseUrl(req)}/catalog` },
              { '@type': 'ListItem', position: 3, name: `${code} passing score`, item: `${baseUrl(req)}/exams/${encodeURIComponent(code)}/passing-score` },
            ],
          },
          faqJsonLd(faqs),
        ],
      }),
    }));
  });
}
