# The free tier, and which models to use

**Nothing on this project may spend the account's credit.** The audit swarm,
the research runners and the bank builders all call OpenRouter, and the
models they call must be free.

## The free models that work

Probed with `tools/probe-free-models.mjs` and `tools/probe-free-writers.mjs`
on 22 October 2026. Twelve free models answer at all; three of them can
write a question bank in the shape the validator wants, and two of those can
also browse.

| model | use | notes |
|---|---|---|
| `poolside/laguna-s-2.1:free` | **writing questions and lesson content** | the fastest of the three that write a bank, $0.000000 every time |
| `minimax/minimax-m3.1-flash:free` | writing | one million tokens of context |
| `nvidia/nemotron-3-ultra-550b-a55b:free` | **research, and writing** | browses, and answers correctly; about 39 seconds a call |
| `dots-studio/dots-3-note-preview:free` | research | browses |
| `openrouter/free` | research | browses, but the answers are unlabelled |

The rest answer but return nothing usable: `nvidia/nemotron-3.5-lightning:free`,
`nvidia/nemotron-3.5-super-vl:free`, `nvidia/nemotron-3.5-content-safety:free`,
`recursive/flint-v1.0:free`, `liquid/lfm-2.5-2.6b:free`,
`cohere/north-mini-code:free` and `xingchen-agi/xing4.0-29b-a4b:free`.

## The rule

- **Writing** goes to `poolside/laguna-s-2.1:free`.
- **Research** goes to `nvidia/nemotron-3-ultra-550b-a55b:free`, which browses.
- The `:online` suffix is **not** used. On the free models the suffix either
  returns 404 or quietly charges: `nvidia/nemotron-3.5-super-vl:online` cost
  $0.007235 for one call, and `poolside/laguna-s-2.1:online` cost $0.007134.
  The free models browse without the suffix.

## Why the free models are not trusted

`poolside/laguna-s-2.1:free` was asked whether a candidate can go back to a
previous question on the Cisco CCNA exam, and it answered **yes**. Cisco's own
pages say the opposite. The model was not wrong about the exam, only about
what the page says, and the difference matters: the panel for the Cisco
examinations recorded the same fact from Cisco.

So the free models are used to *gather*, never to *publish*. Everything they
write is checked:

- `tools/verify-taking.mjs` fetches each source page and looks for the
  numbers the research states. A number the page does not carry is flagged.
- The names of vendors a page does not name are cut: the AWS research wrote
  "online proctored (OnVUE)" where AWS's own page says only "Pearson VUE
  testing center or online proctored exam", and the Google Cloud research
  wrote "Kryterion test center" where Google's page says "onsite-proctored
  exam". Both were rewritten to the page's own words.
- The gates still apply to every question, and the content is read before it
  ships.

## The spend so far

The account was given ten dollars. The first two audit panels and the first
research runs cost $2.99 of it, which is the whole of the spend to date. The
free tier has carried everything since.
