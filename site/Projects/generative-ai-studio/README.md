# Generative AI Studio — Chapter 1 project

**Book chapter:** Fundamentals of Generative AI.  
**Current status:** All 12 phases implemented. Full offline regression verification completed (81 passed, 0 failed, 0 skipped).

- [Phase 1 — Start from scratch](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=1)
- [Phase 2 — Resume from the Phase 1 commit](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=2)
- [Phase 3 — Variational Autoencoder](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=3)
- [Phase 4 — Generative Adversarial Network](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=4)
- [Phase 5 — Autoregressive Text Generation](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=5)
- [Phase 6 — Transformer Architecture](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=6)
- [Phase 7 — LLM Integration](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=7)
- [Phase 8 — LLM-powered AI Agent](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=8)
- [Phase 9 — Generative AI Application Interfaces](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=9)

- [Phase 10 — Data Quality, Bias and Privacy](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=10)

- [Phase 11 — Computational Performance, Ethics and Output Evaluation](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=11)

- [Phase 12 — Integrated Dashboard and Final Testing](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=12)

The default project link opens the latest implemented phase at its first action. The global timeline includes the entire continuous build. The Phase 2 handoff preserves the source files, Git history and simulated time from Phase 1.

| Phase | Actions | Simulated time |
|---|---:|---|
| Initialization and environment setup | 1–149 (149 actions) | D01 00:01–D01 02:29 |
| Dataset preparation | 150–387 (238 actions) | D01 02:30–D01 06:27 |
| Variational Autoencoder | 388–703 (316 actions) | D01 06:28–D01 11:43 |
| Generative Adversarial Network | 704–1010 (307 actions) | D01 11:44–D01 16:50 |
| Autoregressive text generation | 1011–1348 (338 actions) | D01 16:51–D01 22:28 |
| Transformer architecture | 1349–1715 (367 actions) | D01 22:29–D02 04:35 |
| LLM integration | 1716–2089 (374 actions) | D02 04:36–D02 10:49 |
| LLM-powered AI agent | 2090–2529 (440 actions) | D02 10:50–D02 18:09 |
| Generative AI application interfaces | 2530–3113 (584 actions) | D02 18:10–D03 03:53 |
| Data quality, bias and privacy | 3114–3533 (420 actions) | D03 03:54–D03 10:53 |
| Computational performance, ethics and output evaluation | 3534–3906 (373 actions) | D03 10:54–D03 17:06 |
| Integrated dashboard and final testing | 3907–4283 (377 actions) | D03 17:07–D03 23:23 |

The workbench displays line-by-line edits, explicit strike/remove/replacement, terminal commands, illustrative output and staged Git milestones. Actions are derived from the actual work, not a target event count. Earlier snapshots remain available using the timeline or the Build phases sidebar.

## Phase 1

Set up an isolated environment, a packaged Python CLI, standard-library tests and a Git milestone. The project exposes a module entry point and installed console script; it has no third-party runtime dependencies.

## Phase 2

Resume the same project and environment. Create the synthetic corpus, deterministic 8×8 image generator, stratified 75/25 split, JSONL files and manifest. Address real code-design issues (in-place list shuffling and invalid label handling), integrate the dataset command into the existing CLI, and retain Phase 1 capabilities.

Run from the source checkout `project/`:
```sh
python -m pip install -e .
python -m generative_ai_studio
python -m generative_ai_studio --version
python -m generative_ai_studio prepare-data --seed 42
python -m unittest discover -s tests -v
```

Generated learning fixtures: 48/16 image train/validation records, 9/3 text train/validation records. They are not production-scale training data. Generated outputs are ignored by Git. Terminal output and timestamps shown in the replay are simulated examples, not actual execution logs.

## Phase 3

Continue in the same working directory and use the prepared datasets. Install the optional PyTorch dependency, normalize the grayscale pixels, implement the VAE encoder, reparameterization, decoder, reconstruction/KL loss, fix the logits/probabilities mismatch, train on CPU and save the checkpoint, metrics, samples and reconstructions. No trained artifacts are committed; terminal outputs are illustrative.

```sh
python -m pip install -e ".[models]"
python -m generative_ai_studio train-vae --epochs 20 --seed 42
```

## Phase 4

Resume the same Python environment and reuse the existing normalized image tensor loader. Implement the generator and discriminator, catch and fix gradient leakage during the discriminator update, train with alternating optimizer steps, save GAN checkpoints, metrics and generated samples, and retain the earlier VAE outputs. The discriminator scores are diagnostic, not proof of image quality; replay terminal output is illustrative.

```sh
python -m generative_ai_studio train-gan --epochs 30 --noise-dim 16 --seed 42
```

## Phase 5

Use the existing Phase 2 text split. Fit a train-only vocabulary with boundary and unknown tokens, catch the next-token alignment error, implement a learned bigram model, train with token-level cross-entropy, and generate continuations through seeded iterative sampling. Save weights, vocabulary, NLL/perplexity metrics and samples separately from VAE/GAN artifacts. The tiny corpus and one-token context are educational limitations. The tokenizer will be reused by the Transformer phase.

```sh
python -m generative_ai_studio train-text --epochs 80 --seed 42
```

## Phase 6

Reuse the text split and tokenizer. Build fixed-context sequence windows, a decoder-only Transformer with explicit Q/K/V attention, positional embeddings, pre-normalized residual blocks and feed-forward layers. Catch and fix future-token leakage using a prefix-invariance test, train with padding removed from the loss, generate tokens from the rolling context, and store separate weights, vocabulary, metrics and samples. No actual training runs are claimed by the replay.

```sh
python -m generative_ai_studio train-transformer --epochs 40 --context-size 16 --seed 42
```

## Phase 7

Introduce a provider-neutral request/result contract and optional hosted integration. Retain the Phase 6 local checkpoint as a continuation backend; add an explicitly labeled offline mock for zero-credential development. The hosted adapter uses the OpenAI Responses API, explicit model selection, bounded output, a 30-second request timeout and no automatic retries. A response-layout regression corrects the mistaken first-output-item extraction. The simulator keeps mistakes struck through and provides contextual mentor guidance. No hosted calls or actual tests were executed for this replay.

```sh
python -m generative_ai_studio ask "Explain attention"
python -m generative_ai_studio ask "a model" --provider local --max-output-tokens 32
```

For opt-in hosted use, install the llm extra and set OPENAI_API_KEY and OPENAI_MODEL in your environment. Real calls may incur charges and transmit prompts. See [Responses API documentation](https://developers.openai.com/api/reference/python/resources/responses/methods/create).

## Phase 8

Build a bounded decide–act–observe loop over TextProvider. Validate each JSON decision before dispatch, expose only three read-only tool capabilities, preserve observations in run-local context, and stop at a hard model-call budget. Fix the off-by-one loop boundary in the replay and keep the incorrect line visibly struck through. The default mock is a scripted demonstration, not a language model. Optional hosted operation requires the Phase 7 SDK, explicit credentials and model; it may incur charges and sends selected observations to the model. No tests or hosted calls were executed for this replay.

```sh
python -m generative_ai_studio agent "Describe the Transformer" --max-steps 2 --show-trace
```

## Phase 9

Add a transport-neutral service, bounded loopback HTTP endpoints and a compact responsive browser workspace for text generation and agent runs. Server-selected providers preserve the offline default and explicit hosted opt-in. The interface displays status, model/provider identity, optional usage and observable tool traces. The replay shows the missing request Content-Type correction and persistent provider disclosure. The local development server is not public production hosting; no tests or actual server or model calls were executed for this replay.

```sh
python -m generative_ai_studio serve --provider mock --port 8765
```

Open http://127.0.0.1:8765 after running the source application locally.

## Phase 10

Add a read-only dataset audit with schema validation, duplicate-content detection, split leakage, manifest consistency, class support and heuristic privacy screening. Reports contain aggregate findings, not raw records. The hosted adapter rejects recognizable sensitive input before calling the SDK, including agent requests; the browser warns that this is not anonymous processing. Balance of synthetic labels is not evidence of demographic fairness. Regression fixtures are authored but not executed.

```sh
python -m generative_ai_studio audit-data --data artifacts/datasets
```

## Phase 11

Add a bounded offline inference benchmark (p50/p95 latency, reported-token throughput and failures), aggregate sample diagnostics for VAE, GAN, bigram and Transformer, and explicit human-review requirements. The replay corrects a one-based percentile index, preserves the strike history, and does not claim actual benchmark or test execution. No hosted inference calls are made.

```sh
python -m generative_ai_studio benchmark --provider mock --repeats 3
python -m generative_ai_studio evaluate --artifact-root artifacts
```

## Phase 12

Complete the local web workspace with a read-only dataset audit, saved model coverage and experiment diagnostics, an offline-only latency benchmark, human-review requirements and cumulative regressions. The replay preserves the incorrect audit-condition line and its correction. Run the source application from `project/` with `python -m generative_ai_studio serve --provider mock --port 8765`, opening http://127.0.0.1:8765 locally.

Actual offline verification of the reconstructed final source: 81 discovered, 63 passed, 18 skipped (PyTorch unavailable), no failures or errors. Python compilation and JavaScript syntax checks passed; the generated dataset audit passed and the mock benchmark completed 4/4 calls with unavailable token throughput. No hosted calls, training runs or visual browser tests were performed. All twelve implementation phases are complete. This was the initial Phase 12 verification; see the follow-up verification below.

## Phase plan

1. Project initialization and environment setup — implemented
2. Dataset preparation — implemented
3. Variational Autoencoder (VAE) — implemented
4. Generative Adversarial Network (GAN) — implemented
5. Autoregressive text generation — implemented
6. Transformer architecture — implemented
7. LLM integration — implemented
8. LLM-powered AI agent — implemented
9. Generative AI application interfaces — implemented
10. Data quality, bias and privacy — implemented
11. Computational performance, ethics and output evaluation — implemented
12. Integrated dashboard and final testing — implemented

All 12 phases share one continuous timeline and preserve every previous phase's snapshot. The implementation is complete and the follow-up verification below includes the previously skipped model tests.

## Follow-up verification — December 5, 2026

The previously skipped PyTorch tests were run after installing PyTorch 2.15.0+cpu in the verification environment. The replay and application source were tested without changing any historical action or source file.

| Check | Actual result |
|---|---|
| Cumulative Python unittest suite | 81 passed, 0 failed, 0 skipped |
| CPU training smoke run | VAE, GAN, bigram and Transformer trained for two epochs each |
| Dataset audit and saved sample evaluation | Audit passed; all 4 model families evaluated |
| Local Transformer benchmark | 4/4 requests succeeded; zero provider errors |
| Replay continuity | All 4,283 actions and 12 phase handoffs checked |
| Final source fidelity | 46/46 files exactly match published Git blob hashes |
| Strike and remove history | 23 obsolete lines retained in replay; final downloaded source matches committed source |
| Desktop Chromium | All phase URLs, play/pause/resume, seek, previous/next, final bound, file download and phase navigation passed |
| Application browser workflow | Dataset audit, four model cards, mock text generation, agent trace, offline benchmark and report refresh passed |
| Mobile Chromium | Dashboard and replay navigation passed at 390×844; no page-level horizontal overflow |
| Browser runtime errors | None in the tested workflows |

Tests used local copies of the published source. Hosted provider behavior was tested with fake clients only; no paid/live hosted inference was performed. This is an educational test result, not a production-scale performance or safety certification. Historical Phase 12 terminal output is retained as originally recorded.
