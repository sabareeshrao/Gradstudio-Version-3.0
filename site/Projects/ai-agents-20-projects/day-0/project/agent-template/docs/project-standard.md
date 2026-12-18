# Project delivery standard
## 1. Scope before implementation
- State the user problem, acceptance criteria, non-goals and failure modes.
- Identify the source agent, repository URL, exact revision, license and required resources.
## 2. Repository and reproducibility
- Create one independent repository; use Python 3.12 and `uv init` / `uv add` or adapt the starter.
- Commit `pyproject.toml`, `uv.lock`, `.python-version` and `.env.example`; exclude private credentials, caches and `.venv`.
- Keep `src/`, `api/` (when needed), `ui/`, `evals/`, `tests/`, `baseline/` and `docs/` separate.
## 3. Baseline and evaluation design
- Run the original agent at its pinned revision when permitted; store reviewed output and provenance in `baseline/`.
- Freeze representative cases and grading rules before comparing; include edge cases, refusal, retrieval or tool-error cases as appropriate.
- Record model ID, prompts, parameters, dataset hash, grader version, retrieval/tool versions, run date and cost assumptions.
- Hold out a test set; do not tune on it. Use a development set or explicitly report exploratory measurements.
## 4. Report outcomes
- Choose 3–5 relevant metrics, e.g. answer success, grounded citation rate, tool-call accuracy, p95 latency or cost per task.
- Report denominator and units, sampling protocol, run conditions, failure cases and missing data.
- Apply the same case set and graders to both agents. If conditions differ, disclose the mismatch instead of calculating improvement.
- Preserve raw outputs and reviewed metrics; `results.md` is the source of README and resume numbers.
## 5. Test and observe
- Unit-test tools, typed schemas, guardrails and graders; test integrations with offline fixtures or controlled fakes before live calls.
- Make live tests opt-in and bounded. Store no credentials or sensitive input in logs, traces or screenshots.
- Review failure categories and fix a demonstrated failure; rerun tests and evals.
## 6. Release gate
- In a clean clone, run `uv sync --locked`, the test suite, evaluation runner and project startup command.
- Verify container and deployment only when required and available; label pending checks instead of implying success.
- Review git status, staged diff, secrets and licenses. Commit the exact evidence used in the README.
- Publish the repository only after reviewing public content; choose appropriate profile links and a concise project title.
