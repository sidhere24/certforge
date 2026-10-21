# The build harness

**Harness²** (Google Research, Apache 2.0) is a framework for *recursive
agent harnessing*: a harness is the system around a model that enables it to
act as an agent - prompts, tools, memory, skills, orchestration - and
harnessing is the process of optimising that system. It exposes eight
editable components, and it refines them in two directions:

- **task-level recursion** refines the harness for the *current* task, by
  proposing edits, probing their effect, and composing a refined harness from
  the contrast between executions;
- **harnessing-level recursion** carries the adopted harness and the lessons
  that the evidence supports into the *next* task.

The tool itself cannot run in this environment: it needs Linux (there is no
WSL here), `uv`, and model credentials we do not have. But the architecture
is the right one for this build, and it is what the ledger, the plan and the
briefs had already grown into. So the structure is adopted here, with the
components pointing at what actually exists.

| Harness² component | Here | The file |
|---|---|---|
| system prompt | the brief every builder gets | `docs/BANK_BUILDER_HARNESS.md` |
| guardrails | the rules a bank may not break | `docs/BUILD_GUARDRAILS.md` |
| memory | what the last builders learned | `docs/BUILD_LESSONS.md` |
| tool guidance | how to run the gates | `docs/BUILD_GATES.md` |
| subagents | the roles a builder may take | the build plan |
| skills | the scripts a builder may use | `tools/` |
| scripts | the same scripts, as runnable steps | `tools/` |
| plugins | the hooks that run around a job | the work ledger, the publisher |

## The two recursions, in practice

**Task-level.** Before a builder is dispatched, its brief is composed from
the canonical harness plus the parts of `BUILD_LESSONS.md` that bear on that
exam. When the builder finishes, what it found is added to the lessons file
for the next one.

**Harnessing-level.** The lessons file is the memory. It is not a log of
what happened; it is the set of things that are true now, each of them
earned by a failure or a discovery. A builder reads it before it starts, so
the tenth builder does not make the first builder's mistake.

That is what the ledger is for as well: `work-ledger.json` records which
model died on which job, so the next attempt goes on a different model.

## What we do not take from it

- **The benchmark harness.** Harness² is built for refining a harness against
  benchmark tasks with a judge. We have neither: our tasks are real content
  with a real audience, and the gates here are the strict validator, the
  teaching check, the gold measure and the blueprint audit.
- **The executor.** Its OpenCode executor would need an OpenCode server with
  credentials this environment does not have.
- **The recursion loop itself.** We run the equivalent manually, and the
  ledger plus the lessons file are where its state lives.

The paper is arXiv:2610.14224 - *Harness²: Recursive Agent Harnessing for an
Open World*.
