# Day 0 — acceptance and Day 1 handoff
## Verified in authoring
- [x] Readiness lab: 19 tests passed; local toolchain smoke and source provenance verified.
- [x] Template: fresh Git clone, independent Python 3.12 environment, locked sync and 16 regression tests passed.
- [x] Fixture: 4/4 answer, evidence and joint contract passes; regenerated grades match tracked evidence; `results.md` unchanged.
- [x] API: real local HTTP health, known-input and unknown-input requests verified; service stopped afterward.
- [x] Reviewed source template and documentation committed; private env files and generated latest results ignored.
- [ ] Authoring limitation: Docker build/run, real Ollama inference, live cloud calls and hosted tracing not verified.
- [ ] Authoring follow-up: Starlette TestClient/httpx deprecation warning; investigate the migration with the locked regression suite.
## Learner workstation checklist
- [ ] Python 3.12 and uv installed; `uv python list --only-installed`, `uv --version`; project lock sync and tests pass.
- [ ] Git configured with intended name/email; `git --version`, `gh auth status` after login; confirm GitHub profile and public repo settings.
- [ ] Editor ready: Python and Jupyter extensions; correct `.venv` interpreter; notebook kernel verified where needed.
- [ ] Docker engine ready for required days: `docker version`, `docker run --rm hello-world`, `docker compose config`, then project build and smoke.
- [ ] Provider dashboard: selected model IDs, budget/spend controls reviewed, private `.env`; optional bounded key test only after deliberate setup.
- [ ] Tavily configured privately when required; tracing opt-in with privacy and trace routing reviewed.
- [ ] Ollama available for local-model days: `ollama --version`, pull intended model and verify inference/embedding on compatible hardware.
- [ ] Node/npm versions satisfy the chosen MCP Inspector release; FFmpeg and FFprobe available for media projects.
- [ ] Original source collection cloned, exact revision and license recorded; select a concrete source agent for Day 1.
- [ ] Review the template's README, results.md, demo plan and portfolio guide. Record real future metrics only after evaluation.
## Day 1 start
1. Read the Day 1 requirements and choose a specific original agent; inspect its inputs, tools, dependencies and license.
2. Create a new repository from the template (without its demo fixture claims); initialize its own Git history and resolve only required dependencies.
3. Define the test and evaluation cases and grading criteria; run the original baseline where permitted.
4. Build the improved agent incrementally, keep code and tests in sync, and review measurable outcomes.
5. Generate the new results.md, README, real demo and interview walkthrough using the project's evidence.
Day 0 replay is complete. Real workstation readiness depends on the unchecked gates required by the next project.
