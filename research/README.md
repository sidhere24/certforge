# research/

One file per exam, written by the research pass in `docs/RESEARCH_CRAWL_PROMPT.md`
**before** any content is generated. It is the evidence trail: what the official
outline says, which subdomains candidates report seeing most, which question formats
the exam uses, what was verified and where.

`research/<exam-code-lowercase>.json`, shaped like this:

```json
{
  "exam": "SC-300",
  "researchDate": "2026-10-17",
  "outline": { "url": "...", "fetched": true, "looksCurrentAsOf": "2026-08",
               "domains": [ { "name": "...", "officialWeight": "20-25%" } ] },
  "frequency": [ { "subdomain": "...", "mentionCount": 14, "sources": ["..."],
                   "confidence": "high", "note": "..." } ],
  "questionStyle": { "formatsSeen": ["..."], "reportedScenarioShare": "...", "notes": "..." },
  "sources": [ { "url": "...", "tier": 1, "usedFor": "...", "accessed": "..." } ],
  "couldNotVerify": [ "..." ]
}
```

Two things about this folder that matter more than the shape:

1. **`couldNotVerify` is never empty.** If a model says it verified everything, the
   research did not happen. That list is the honest edge of the file.
2. **`frequency` sets emphasis, never a fact.** A tier-3 source (a forum post) may
   change how many questions a subdomain gets. It may never be the only support for
   a number, a limit or a product behaviour.

Nothing here is imported by the application. It exists so that in six months you can
tell whether a question was written from the current documentation or from a model's
memory — and so the question counts per subdomain can be explained instead of guessed.

Once the exam's questions are built, the subdomain counts here are also the natural
source for `seed/raw/EXAM_DOMAINS.json` weights, which are currently `null` in every
row.
