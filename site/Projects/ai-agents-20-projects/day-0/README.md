# Day 0 — AI Engineering Setup

Part of [AI Agents · 20 Projects](../). One continuous workstation-setup replay, preceding twenty independent agent repositories.

**Status: Phases 1–10 replay complete (10/10); actions 1–1308, D01 09:00–D02 06:47.** Primary path is Windows PowerShell; macOS/Linux equivalents are included in the reusable checklist. All replay outputs and timestamps are illustrative, not evidence of software installed on a learner's machine.

## Phase plan

| ID | Phase | Status | Scope |
|---|---|---|---|
| D0-P01 | Workstation Inspection | Implemented | OS, shell, CPU/RAM/storage, virtualization, command inventory and private workspace |
| D0-P02 | Python & Dependency Management | Implemented | Python 3.12, uv, lockfiles and isolation |
| D0-P03 | Git & GitHub | Implemented | Git, staging, commits, branch, merge, local remote, fresh clone and optional GitHub authentication/publication |
| D0-P04 | Development Workspace | Implemented | VS Code, portable extension/test/debug configuration, notebook experiment and conditional kernel setup |
| D0-P05 | Container Infrastructure | Implemented | Docker/WSL setup, smoke checks, Dockerfile, context allowlist, Compose and runtime-only fallback |
| D0-P06 | Cloud AI Services | Implemented | OpenAI/Tavily configuration, spend boundaries, blank environment template, opt-in bounded probe, offline tests |
| D0-P07 | Observability & Local AI | Implemented | Hosted trace configuration, Langfuse alternative, Ollama model setup, local trace fixture, embedding checks |
| D0-P08 | Supporting Toolchain | Implemented | Compatible Node/npm, Inspector release review, FFmpeg/FFprobe smoke, upstream clone and baseline provenance |
| D0-P09 | Reusable Project Foundation | Implemented | src, API/UI, evals, tests, baseline, docs, environment and packaging |
| D0-P10 | Engineering & Portfolio Standards | Implemented | Smoke checks, README, measured metrics, resume and interview practice |

## Phase 1 chapters
- D0-P01-C1: Establish the workstation baseline — actions 1–8
- D0-P01-C2: Discover existing tools without installing anything — actions 9–13
- D0-P01-C3: Create a private workspace and record the checks — actions 14–31
- D0-P01-C4: Readiness review and phase handoff — actions 32–33

## Phase 2 chapters
- D0-P02-C1: Install and verify the Python toolchain — actions 34–40
- D0-P02-C2: Create the isolated practice project — actions 41–47
- D0-P02-C3: Manage and lock development dependencies — actions 48–57
- D0-P02-C4: Build a minimal runtime readiness check — actions 58–77
- D0-P02-C5: Test positive and negative cases — actions 78–91
- D0-P02-C6: Verify reproducibility and hand off to Git — actions 92–95

## Phase 3 chapters
- D0-P03-C1: Install and verify source-control tools — actions 96–100
- D0-P03-C2: Initialize the existing readiness lab and protect local files — actions 101–112
- D0-P03-C3: Stage and commit the tested foundation — actions 113–118
- D0-P03-C4: Write a run guide on a feature branch — actions 119–138
- D0-P03-C5: Practice a remote and rebuild a clean clone — actions 139–149
- D0-P03-C6: Prepare GitHub authentication and publication — actions 150–157

## Phase 4 chapters
- D0-P04-C1: Open the existing Git repository in VS Code — actions 158–163
- D0-P04-C2: Install and recommend the editor extensions — actions 164–177
- D0-P04-C3: Align the editor, terminal and test runner — actions 178–192
- D0-P04-C4: Configure a reproducible debugging session — actions 193–211
- D0-P04-C5: Prepare a Jupyter experiment and handle missing dependencies — actions 212–241
- D0-P04-C6: Review and commit the portable workspace — actions 242–247

## Phase 5 chapters
- D0-P05-C1: Check virtualization and Docker prerequisites — actions 248–254
- D0-P05-C2: Install Docker Desktop and validate the engine — actions 255–263
- D0-P05-C3: Define precisely what may enter the image — actions 264–272
- D0-P05-C4: Build a reusable, non-root Python runtime image — actions 273–289
- D0-P05-C5: Describe repeatable container runs with Compose — actions 290–304
- D0-P05-C6: Verify source and production dependencies without fabricating Docker results — actions 305–313
- D0-P05-C7: Commit the container foundation and hand off to cloud services — actions 314–318

## Phase 6 chapters
- D0-P06-C1: Choose providers and configure spending boundaries — actions 319–325
- D0-P06-C2: Create the public configuration contract and protect real secrets — actions 326–336
- D0-P06-C3: Build a validation-first cloud readiness command — actions 337–408
- D0-P06-C4: Prove the request policy with offline tests — actions 409–455
- D0-P06-C5: Run offline validation and document optional live checks — actions 456–460
- D0-P06-C6: Commit the public contract and preserve the local security boundary — actions 461–465

## Phase 7 chapters
- D0-P07-C1: Choose an observability boundary and prepare tracing configuration — actions 466–485
- D0-P07-C2: Prepare Ollama and the two distinct local model roles — actions 486–493
- D0-P07-C3: Build a traced local AI readiness command — actions 494–577
- D0-P07-C4: Test the local trace and embedding contracts — actions 578–622
- D0-P07-C5: Run the fixture and prepare the optional real local smoke check — actions 623–627
- D0-P07-C6: Commit the observability and local AI foundation — actions 628–632

## Phase 8 chapters
- D0-P08-C1: Prepare a supported Node.js toolchain — actions 633–638
- D0-P08-C2: Review and pin the MCP Inspector package before Day 14 — actions 639–642
- D0-P08-C3: Install and verify the native media toolchain — actions 643–646
- D0-P08-C4: Build a reproducible toolchain and media smoke command — actions 647–696
- D0-P08-C5: Test the media acceptance contract — actions 697–719
- D0-P08-C6: Clone and inspect the original 500 AI Agents source once — actions 720–726
- D0-P08-C7: Record baseline provenance without inventing benchmark results — actions 727–740
- D0-P08-C8: Commit the supporting toolchain and prepare the reusable foundation — actions 741–745

## Phase 9 chapters
- D0-P09-C1: Create a clean, reusable project instead of extending the readiness lab — actions 746–774
- D0-P09-C2: Package the core and define the typed request/response contract — actions 775–825
- D0-P09-C3: Implement the deterministic tool, prompts and shared agent — actions 826–849
- D0-P09-C4: Expose the same core through HTTP and Streamlit — actions 850–885
- D0-P09-C5: Build a reusable evaluation dataset and runner — actions 886–931
- D0-P09-C6: Test the agent, API and Streamlit adapter — actions 932–1011
- D0-P09-C7: Prepare an API container and document the architecture — actions 1012–1082
- D0-P09-C8: Verify and commit the reusable template — actions 1083–1089

## Phase 10 chapters
- D0-P10-C1: Start the final acceptance review with real evidence — actions 1090–1093
- D0-P10-C2: Turn evaluation records into measured, auditable results — actions 1094–1158
- D0-P10-C3: Make the repository readable to another engineer — actions 1159–1189
- D0-P10-C4: Create reusable engineering and release standards — actions 1190–1263
- D0-P10-C5: Commit the evidence and reproduce everything in a clean clone — actions 1264–1278
- D0-P10-C6: Record the final workstation gates and Day 1 handoff — actions 1279–1308

## Deliverable and acceptance

The original learning requirement is workstation inspection; supplementary topics are shell resolution, hardware capacity, privacy and workspace boundaries. The practical output is [workstation-checklist.md](project/workstation-checklist.md). Phase 1 is inspection only. Phase 2 creates [a runnable Python readiness lab](project/python-readiness/) using uv. Its metadata, Python pin, generated lock, readiness checker and tests are tracked; the virtual environment and secrets stay local. Phase 3 adds stronger ignore rules and a [run guide](project/python-readiness/README.md). The local Git demonstration uses a disposable bare remote; GitHub authentication and publishing are optional learner actions, not performed during authoring. The replay records cumulative authored files rather than emulating branch checkout file removal. Phase 4 adds portable `.vscode/extensions.json`, `.vscode/settings.json`, `.vscode/launch.json` and an unexecuted [readiness notebook](project/python-readiness/readiness.ipynb). The optional IPyKernel dependency could not be resolved in the authoring environment; the original lock is deliberately retained. On a connected workstation, run `uv add --dev ipykernel`, review and commit both changed dependency files after tests, then select the project `.venv` in the notebook kernel picker and run all cells. VS Code UI interactions are illustrative. Phase 5 adds [Dockerfile](project/python-readiness/Dockerfile), `.dockerignore` and [compose.yaml](project/python-readiness/compose.yaml) for a non-root, read-only, network-free one-shot checker. Actual Docker build and execution require a working local Linux-container engine and registry access. The base image tag is not a digest and the pinned uv image tag still needs a successful pull. On a configured learner workstation, first run `docker run --rm hello-world`, then `docker compose -p day0-readiness config`, `docker compose -p day0-readiness build readiness`, and `docker compose -p day0-readiness run --rm --no-deps readiness`. Verify each exit status before continuing. Phase 6 adds a blank [environment example](project/python-readiness/.env.example), [cloud readiness command](project/python-readiness/cloud_readiness.py), and five offline [cloud tests](project/python-readiness/tests/test_cloud_readiness.py). The optional learner dashboard steps create or select a dedicated project, configure an appropriate enforced spend limit where supported, review usage/alerts, and choose current model IDs. Copy `.env.example` to an ignored `.env` only when absent; fill credentials locally and use `openai:<actual_model_id>` for both model roles. Run `uv run --locked --env-file .env python cloud_readiness.py` to validate local shapes with no network requests. Only after checking limits and deliberately allowing calls, append `--live` for up to two model metadata GETs and one basic Tavily search that may consume credits. No generation calls, automatic retries, redirects or secret output. A successful status is not proof of generation access or remaining budget. The existing Docker recipe remains scoped to the Python checker. No real cloud credentials or external service account changes were made during authoring. Phase 7 extends the environment template for optional LangSmith tracing and the local model tags. The current LangSmith agent/environment routing requires a compatible SDK; configure the actual agent ID, blank credential and privacy controls locally, then enable hosted tracing deliberately. Merge new fields into existing `.env` rather than overwriting it. Langfuse is an alternative; its self-hosted deployment is reserved for Day 18. [local_ai_readiness.py](project/python-readiness/local_ai_readiness.py) emits correlated redacted JSON stage events in fixture mode by default. With Ollama installed and the two local tags pulled, `uv run --locked --env-file .env python local_ai_readiness.py --live` contacts only the fixed loopback endpoint, requesting generation and batch embeddings. Use locally installed models, not cloud tags. The existing Docker recipe remains unchanged. No hosted trace, model download or real inference was performed during authoring. Phase 8 adds [toolchain_readiness.py](project/python-readiness/toolchain_readiness.py), six test cases and [baseline/source-record.json](project/python-readiness/baseline/source-record.json). Node 18 is end-of-life; current MCP Inspector 2.18.0 registry metadata requires Node `^22.23.4 || ^24.22.1 || >=26.12.1` and the observed Node 24.22.3 is compatible. Review the current requirements and pinned package before launching Inspector in Day 14; it was not installed or executed here. The real FFmpeg smoke generates temporary synthetic audio and verifies a one-second, 16 kHz mono PCM stream without retaining media. The upstream repository was cloned once into a separate scratch sibling and its actual revision recorded; the clone itself is not committed. No upstream baseline agent has been run and no before/after metrics are invented.

The simulator uses the approved Generative AI Studio workbench and deterministic replay engine. 1308 unique action IDs, 1299 contextual mentor notes, 49385 narration words. Day 0 replay is complete: preserve this history and start Day 1 as a separate project. Mentor narration for Phases 6–10 has been expanded in place, with unchanged replay actions, timestamps and source history. The narration also identifies static-review limitations of the fixture reporting and liveness contract; these are not implementation fixes.

## Verification

Phase 2 verification on Linux: uv 0.13.9, CPython 3.12.16. Actual uv init, Python pin, uv add --dev pytest, uv lock --check and uv sync --locked succeeded. `uv run --locked python main.py` reported Python 3.12, isolation True and readiness True. `uv run --locked python -m pytest -q` collected and passed 4 cases (0 failed, 0 skipped). Windows WinGet installation and Windows-specific commands are illustrative, not executed here.

Phase 3 verification: Git 2.56.1; created the initial commit, documentation branch and merge commit (three total); pushed to a local bare remote, fetched and cloned it. The clone had seven committed files, no local override or virtual environment copied, and passed `uv sync --locked`, readiness execution and all four tests. GitHub-specific operations were not executed. No actual credentials were used. See [gh auth login](https://cli.github.com/manual/gh_auth_login) and [gh repo create](https://cli.github.com/manual/gh_repo_create) for learner-side instructions.

Phase 4 verification: IPyKernel was unavailable offline and the package registry request timed out. After the attempt completed, both original dependency files were unchanged, `uv lock --check` and `uv sync --locked --offline` succeeded, the readiness check passed, and pytest collected and passed all four cases. All three VS Code JSON files parsed; the notebook has one Markdown and two unexecuted code cells with unique IDs and empty outputs. Both code cells executed successfully in a shared namespace using the locked Python runtime (not a Jupyter kernel). Created a real local workspace commit. VS Code and Jupyter GUI execution were not available in authoring. See [Python environments](https://code.visualstudio.com/docs/python/environments), [debugging](https://code.visualstudio.com/docs/python/debugging), [testing](https://code.visualstudio.com/docs/python/testing), and [Jupyter notebooks](https://code.visualstudio.com/docs/datascience/jupyter-notebooks).

Phase 5 verification: Docker CLI, daemon socket and alternative container tools were unavailable in authoring. No container image was built, pulled, inspected or executed. The Compose YAML parsed and the specified build/runtime contract and explicit build-context allowlist passed source-level checks. In a fresh sibling directory containing only pyproject.toml, uv.lock, .python-version and main.py, `uv sync --locked --no-dev --offline --no-cache` succeeded, direct runtime execution reported Python 3.12, isolation True and readiness True, and pytest was absent. All four development tests also passed. This fallback is a dependency/runtime check, not container isolation. A local configuration commit was made. Consult [Docker Desktop Windows installation](https://docs.docker.com/desktop/setup/install/windows-install/), [uv in Docker](https://docs.astral.sh/uv/guides/integration/docker/) and [Docker build context](https://docs.docker.com/build/concepts/context/).

Phase 6 verification: with a sanitized environment, the blank template caused the expected exit 2 and reported only field names. Git ignore checks excluded `.env` and `.env.local`; the tracked example contains empty values. All nine tests passed (four earlier, five new); the new tests use an injected transport to verify no network by default, configuration failure, safe output, exact request destinations/methods and early stopping after failure. The original lock remains valid and no new dependencies were installed. A weak repeated stdout-capture assertion was crossed out and replaced in the replay; final source contains the corrected version. A local configuration commit was made. No live credential validation or external provider requests were performed. Consult [OpenAI project controls](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform), [model metadata API](https://platform.openai.com/docs/api-reference/models/retrieve), [pricing](https://platform.openai.com/pricing/), [Tavily search API](https://docs.tavily.com/documentation/api-reference/endpoint/search) and [uv dotenv loading](https://docs.astral.sh/uv/concepts/configuration-files/).

Phase 7 verification: the optional LangSmith package could not be resolved offline, and the original lock remained valid. Ollama and Docker were absent from the authoring environment. The fixture command emitted two successful JSON span records with a shared trace ID and a three-dimensional synthetic embedding summary; this is not a real model embedding dimension or inference benchmark. All 13 tests passed (nine earlier, four new), including no-network fixture behavior, fake local request bounds, malformed vector rejection, safe error logging and first-failure stopping. A real local source commit was made. Hosted trace submission and actual Ollama model execution remain conditional learner checks. See [LangSmith quickstart](https://docs.langchain.com/langsmith/observability-quickstart), [trace routing](https://docs.langchain.com/langsmith/log-traces-to-agent), [privacy controls](https://docs.langchain.com/langsmith/mask-inputs-outputs), [Langfuse tracing](https://langfuse.com/docs/observability/get-started), [Ollama Windows](https://docs.ollama.com/windows), [generation](https://docs.ollama.com/api/generate) and [embeddings](https://docs.ollama.com/api/embed).

Phase 8 verification: Node 24.22.3, npm/npx 11.19.1 and FFmpeg/FFprobe 7.1.5 were present. Inspector metadata was absent offline but the registry request succeeded; the pinned package's integrity metadata was retrieved without executing the package. The toolchain smoke executed Node and FFmpeg, generated stereo 48 kHz audio, converted it to 16 kHz mono pcm_s16le, and independently validated the observed duration of 1.0 seconds with FFprobe. All 19 pytest cases passed (13 prior, six new). The upstream Git clone was clean at `e48f78ccf182746d4f01e2093fe2ccd884269656`; root MIT license and candidate `agents/01-web-research-agent` file layout were inspected without executing any upstream code. Source record validity and revision match were verified. The actual local source commit was made. See [Node release status](https://nodejs.org/en/about/previous-releases), [MCP Inspector](https://github.com/modelcontextprotocol/inspector), [FFmpeg documentation](https://ffmpeg.org/documentation.html) and [upstream repository](https://github.com/ashishpatel26/500-AI-Agents-Projects).

Phase 9 verification: a separate [agent template](project/agent-template/README.md) was initialized with Python 3.12 and a real 49-package uv resolution. All 12 template tests passed (one Starlette TestClient/httpx deprecation warning), including Streamlit AppTest. The four synthetic evaluation cases all passed both answer and evidence checks; the [measured report](project/agent-template/evals/results/fixture.json) is committed. Local Uvicorn HTTP requests to /health and /ask succeeded. The template was committed independently with 26 tracked files and a clean working tree. Docker is unavailable in authoring; the container recipe is included but its build and runtime are unverified. No LLM calls, provider credentials, live baseline results or artificial before/after improvements are claimed. See [uv build backend](https://docs.astral.sh/uv/concepts/build-backend/), [FastAPI testing](https://fastapi.tiangolo.com/tutorial/testing/) and [Streamlit AppTest](https://docs.streamlit.io/develop/api-reference/app-testing/st.testing.v1.apptest).

Phase 10 verification: the template now includes [measured results](project/agent-template/results.md), a validated reporting utility and four additional reporting-guardrail tests, the [project delivery standard](project/agent-template/docs/project-standard.md), a [demo recording plan](project/agent-template/docs/demo.md), and the [portfolio and interview method](project/agent-template/docs/portfolio.md). The final local template revision `9b22fa6` was independently cloned, a new Python 3.12 virtual environment was synchronized with the locked cached artifacts, and all 16 template tests passed (one Starlette TestClient/httpx deprecation warning). The raw fixture evaluation reproduced byte for byte and the generated results.md was unchanged; all three contract metrics are 4/4 on the synthetic cases, original baseline not run. Actual loopback HTTP health, known and unknown requests passed; the earlier readiness lab retained all 19 passing tests. Both repositories were clean. Docker, real Ollama inference, live provider calls, hosted tracing, and actual learner workstation configuration remain unverified. No recorded demo, production deployment or model-quality result is claimed. The [Day 0 acceptance and Day 1 handoff](project/day0-handoff.md) separates observed authoring checks from learner-specific gates.

To reproduce locally, install uv from its [official installation guide](https://docs.astral.sh/uv/getting-started/installation/), run `uv python install 3.12`, then in `project/python-readiness` run `uv sync --locked`, `uv run --locked python main.py` and `uv run --locked python -m pytest -q`. The lab is a disposable readiness exercise, not Day 1's agent.

Run `node verify.mjs` from this directory to check timeline continuity, full narration, chapter boundaries, reverse seeking and final checklist reconstruction. The learner's Windows environment and installations are not executed by this browser simulator.

[Open overview](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/) · [Open Phase 1](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=1)

[Open Phase 2](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=2)

[Open Phase 3](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=3)

[Open Phase 4](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=4)

[Open Phase 5](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=5)

[Open Phase 6](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=6)

[Open Phase 7](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=7)

[Open Phase 8](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=8)

[Open Phase 9](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=9)

[Open Phase 10](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=10)
