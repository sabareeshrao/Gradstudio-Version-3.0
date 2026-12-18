# Agent Template — Day 0
A reusable, deterministic agent foundation with one typed core, a FastAPI API, a Streamlit demo and reproducible evaluations.
## Results
| Metric | Template | Original agent baseline |
|---|---:|---|
| Exact answer | 4/4 (100.0%) | Not run |
| Evidence contract | 4/4 (100.0%) | Not run |
| Joint contract | 4/4 (100.0%) | Not run |
Four synthetic cases, not a model-quality benchmark. See [results.md](results.md) and [raw evaluation evidence](evals/results/fixture.json).
## Demo
Run the UI and ask a known question, then an unknown one. Follow the [60–90 second demo script](docs/demo.md). No recorded video or hosted trace is claimed yet.
## Run locally
After cloning this project, enter its root, install uv if needed, then run `uv python install 3.12` and `uv sync --locked`.
Copy `.env.example` to `.env` only when a future integration needs local configuration; the fixture requires no keys. Never commit the private file.
- API: `uv run --locked uvicorn api.main:app --host 127.0.0.1 --port 8000` (open `/docs`).
- UI: `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`
- Tests: `uv run --locked python -m pytest -q`
- Evals: `uv run --locked python evals/run_evals.py`
- Report: `uv run --locked python evals/report.py` (regenerates reviewed `results.md`).
- Container (conditional): `docker compose build` then `docker compose up api`.
Ask `What is uv?` or `What is a lockfile?`; unknown questions should return no fixture evidence.
## Architecture and design decisions
See [architecture](docs/architecture.md). The core is packaged under `src/my_agent`; API, UI and evals share it. A fixture is used instead of live inference so initial verification is deterministic and credential-free.
- Shared typed core instead of duplicated API/UI logic: one contract to test and change.
- Fixture instead of live LLM in the starter: deterministic, inexpensive tests; real model behavior must be evaluated later.
- Lockfile instead of unconstrained installs: reproducible resolution, with dependency updates reviewed deliberately.
- Separate raw evaluation evidence and generated metrics: avoid hand-entered percentages and unmeasured baseline claims.
## Evaluation
The four cases cover two known questions, normalized input and one unknown question. Exact answer and evidence ID are graded independently; a joint pass requires both.
No original agent was selected or run for this generic template. Compare a real baseline and improved agent only on the same held-out cases, grader, configuration and measurement conditions.
See the [project standard](docs/project-standard.md) and [portfolio/interview guide](docs/portfolio.md) for adapting the measurement process to later projects.
## Limitations and next steps
This is not a production or model-quality benchmark. The fixture has only two curated facts; Docker execution was not verified. Real agent baselines, traces, screenshots and resume metrics require later measured work.
## Credits
Reference collection: https://github.com/ashishpatel26/500-AI-Agents-Projects — see [baseline provenance](baseline/README.md).
