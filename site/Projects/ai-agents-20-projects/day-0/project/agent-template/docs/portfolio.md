# Portfolio and interview method
## Resume: Google XYZ formula
Accomplished [X] as measured by [Y], by doing [Z].
- X describes the outcome; Y is a measured result from `results.md`; Z is the technical decision or implementation that caused it.
- Replace bracketed targets only with observed numbers; avoid a percentage improvement until both baseline and after results are comparable.
### Practice bullet (Day 0 fixture)
Validated a reusable Python agent contract across 4/4 synthetic cases by sharing typed logic between FastAPI and Streamlit and generating audited answer/evidence results.
Impact: one tested core reduces duplicated application behavior; no production, model-quality or numerical improvement claim is supported.
## Choose projects for the role
- RAG / retrieval: consider Days 2, 3 and 10 if their completed work is relevant.
- Platform / infrastructure: consider Days 17–20.
- Multi-agent systems: consider Days 11–14.
- Select 4–6 finished, relevant projects; use actual README results and rewrite each bullet for the job.
## Two-minute walkthrough
- Problem (15s): one repeatable starting point for independent projects.
- Architecture (35s): typed schemas, shared fixture tool, HTTP/UI adapters, eval runner.
- Hardest decision (25s): fixture versus live calls; deterministic tests now, model evaluation later.
- Evidence (25s): 4/4 cases pass answer and evidence contracts; state the denominator and baseline not run.
- Next step (20s): build the first real agent, run a comparable original baseline and evaluate failures.
## Practice technical answers (60–90 seconds each)
1. Why separate unit tests from evaluations? Tests protect contracts; evals score defined cases for task outcomes. Both run independently in the template.
2. Why use a shared core? Adapters translate I/O while the same validated behavior is exercised by API and UI tests. An alternative is duplicating logic, which risks drift.
3. Why not claim baseline improvement? The original agent has not been run on comparable cases. The 4/4 fixture result is measured; improvement is not.
4. How do you reproduce results? Restore the locked environment, run the same dataset and compare reviewed raw grades and generated report; verify configuration and dataset identity.
5. What would you improve? Replace the synthetic fixture with a task-specific held-out evaluation, inspect failures, add bounded live integration, then measure outcomes.
## Daily practice
- Speak the answers aloud; time each response, note unanswered follow-ups and return to the actual project artifacts.
- Do not recite this guide verbatim. Explain your own decision and numbers; update results before updating the resume.
