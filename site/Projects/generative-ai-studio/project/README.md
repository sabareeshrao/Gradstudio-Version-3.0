# Generative AI Studio

Independent chapter project: Fundamentals of Generative AI.

## Phase 1 — Initialization and environment setup

Python 3.11 or later; no third-party runtime dependencies.

Create and activate a virtual environment, then install the package:

```sh
python -m venv .venv
# PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install -e .
```

Run the app and its tests:

```sh
python -m generative_ai_studio
python -m generative_ai_studio --version
python -m unittest discover -s tests -v
```

Model and dataset implementation will follow in later phases.

## Phase 2 — Dataset preparation

Continue in the same checkout and activated environment. Generate the learning dataset:

```sh
python -m generative_ai_studio prepare-data --seed 42
python -m unittest discover -s tests -v
```

Output: `artifacts/datasets/` (excluded from Git).
- Images: 64 synthetic 8×8 grayscale patterns, four balanced labels; 48 training, 16 validation.
- Text: 12 original toy sentences, deduplicated; 9 training, 3 validation.
- A manifest records the seed, counts, labels, shape, pixel range, split fraction and provenance.

These tiny fixtures are for learning and smoke tests, not production training.
The original corpus is versioned under `data/`. Use the source checkout for the dataset command.
No real personal information or external datasets are required.

## Phase 3 — Variational Autoencoder (VAE)

Continue in the same checkout and prepared dataset environment.

```sh
python -m pip install -e ".[models]"
python -m generative_ai_studio train-vae --epochs 20 --batch-size 8 --latent-dim 4 --seed 42
python -m unittest discover -s tests -v
```

The CPU model maps a 64-pixel vector to a learned four-dimensional mean and log variance,
samples a latent vector through reparameterization, then decodes raw logits.
Training minimizes binary cross-entropy with logits plus KL divergence per image.
Validation uses a deterministic mean-latent reconstruction plus KL proxy (not a sampled ELBO).

The ignored `artifacts/vae/` folder contains model weights, epoch metrics, eight generated
samples, and validation reconstruction pairs as JSONL pixels. This tiny synthetic dataset
is a learning exercise, not evidence of production model quality.

## Phase 4 — Generative Adversarial Network (GAN)

Resume the same environment with the Phase 2 dataset and Phase 3 PyTorch extra.

```sh
python -m generative_ai_studio train-gan --epochs 30 --batch-size 8 --noise-dim 16 --seed 42
python -m unittest discover -s tests -v
```

An unconditional generator maps a random 16-dimensional vector onto 64 normalized pixels.
A discriminator learns raw real/fake logits. Alternate the two optimizer updates:
detach generated samples for the discriminator update, then freeze discriminator
parameters during the generator update while allowing gradients to reach the generator.
The discriminator's validation confidence is diagnostic, not a measure of image quality.

GAN checkpoints, metrics and generated samples live under ignored `artifacts/gan/`.
VAE artifacts remain under `artifacts/vae/`. This tiny dataset is only a learning fixture;
adversarial losses do not guarantee realistic or diverse samples.

## Phase 5 — Autoregressive text generation

Continue using the existing PyTorch extra and Phase 2 text splits.

```sh
python -m generative_ai_studio train-text --epochs 80 --batch-size 16 --seed 42
python -m unittest discover -s tests -v
```

Build a training-only word-level vocabulary with reserved boundary and unknown tokens.
For each sentence, use input IDs except the last and corresponding targets shifted one
position forward. Train a learned bigram model with next-token cross-entropy, report
held-out token-level negative log-likelihood and perplexity, and generate one token
at a time with seeded temperature sampling, stopping at EOS or the token cap.

Ignored artifacts under `artifacts/text/`: weights, vocabulary, metrics and generated
samples. The model has only one-token context and the tiny corpus cannot support
general-purpose text generation. The tokenizer is reusable for the Transformer phase.

## Phase 6 — Transformer architecture

Reuse the training-only tokenizer and text split; no pretrained weights are required.

```sh
python -m generative_ai_studio train-transformer --epochs 40 --context-size 16 --seed 42
python -m unittest discover -s tests -v
```

The decoder-only Transformer includes learned token and position embeddings, explicit
multi-head scaled dot-product self-attention with a causal mask, pre-normalized
residual connections, a feed-forward network and vocabulary logits.
Fixed-length sequence windows use right padding, and cross-entropy excludes PAD.
Generation consumes only the current context window and stops at EOS or the token cap.

Outputs under ignored `artifacts/transformer/`: checkpoint, vocabulary, metrics and
samples. Keep the bigram baseline under `artifacts/text/` for comparison. The small
synthetic corpus is an educational fixture, not a general-purpose language model.


## Phase 7 — LLM integration

Continue in the existing checkout. The default provider is an explicitly labeled offline mock.

```sh
python -m generative_ai_studio ask "Explain attention"
python -m generative_ai_studio ask "a model" --provider local --max-output-tokens 32
```

The local adapter restores the trusted Phase 6 checkpoint and exact vocabulary. It
only generates a continuation from the tiny educational model; it does not follow instructions.

For optional hosted inference, install the SDK and configure OPENAI_API_KEY and
OPENAI_MODEL in your shell environment (never commit a key). Explicitly select
the hosted provider; a real request sends the prompt to OpenAI and may incur cost.

```sh
python -m pip install -e ".[llm]"
python -m generative_ai_studio ask "Explain attention" --provider openai --instructions "Be concise" --max-output-tokens 128
```

The hosted adapter uses the Responses API, requests no response-object storage,
and disables automatic retries. This does not guarantee zero provider-side retention.
It handles incomplete results, missing token usage and no-text responses explicitly.
Offline tests use injected fake clients; they never make a real hosted request.

```sh
python -m unittest discover -s tests -v
```

Provider contract: LLMRequest carries prompt, optional instructions and output budget;
LLMResult returns text, provider, model, status and optional usage. The future agent
will depend on TextProvider rather than a particular external SDK.


## Phase 8 — LLM-powered AI agent

The agent converts a goal into one validated JSON decision at a time. A decision
either calls an allowlisted tool or produces a final answer. Tool results become
observations in the next model request; the run stops at the configured model-call
budget (1–8). This is bounded orchestration, not unrestricted autonomy.

```sh
python -m generative_ai_studio agent "Describe the Transformer" --max-steps 2 --show-trace
```

The default mock is scripted: it inspects model_info for the Transformer and yields
an explicitly labeled fixture answer. It is not a general-purpose goal solver.

Supported read-only tools:
- model_info: fixed descriptions of VAE, GAN, bigram and Transformer.
- dataset_summary: validated partition counts from the prepared manifest.
- experiment_summary: selected numeric metrics from the last saved experiment epoch.

Only application-owned tool names, model identifiers and artifact paths are allowed.
No shell, file writes, arbitrary paths or network tools are exposed. Malformed or
incomplete decisions are rejected; missing artifacts become failure observations.

For optional hosted inference, configure the Phase 7 SDK, OPENAI_API_KEY and
OPENAI_MODEL, then opt in to the network provider:

```sh
python -m generative_ai_studio agent "Compare the saved text experiments" --provider openai --max-steps 4 --show-trace
```

A hosted run transmits the goal, tool schema and selected observations, and may
incur charges for up to the configured number of model calls. The local Phase 6
continuation model is not exposed as an agent backend. Never send sensitive goals
or private artifact contents. The tool trace records observable actions, not hidden reasoning.

```sh
python -m unittest discover -s tests -v
```


## Phase 9 — Generative AI application interfaces

Start the local development server from the existing project environment:

```sh
python -m generative_ai_studio serve --provider mock --port 8765
```

Open http://127.0.0.1:8765 in a browser. The server binds only to IPv4 loopback;
use that exact address, not localhost or another hostname. The mock displays
explicitly labeled offline results and a scripted agent demonstration.

The web interface uses the server-selected backend, not credentials in browser code.
It supports text generation and, for instruction-capable providers, the agent workflow.
Responses display model/provider provenance, status, optional usage, and observable
tool execution records. A step-limited agent run has no final answer.

The JSON routes are GET /api/capabilities, POST /api/ask and POST /api/agent.
POST requires application/json and bounded, validated request fields. Static assets
are allowlisted and same-origin; generated text is rendered as text, not HTML.

For the local educational Transformer, select --provider local after training Phase 6.
For optional hosted use, configure the Phase 7 SDK and environment variables, then
explicitly start the server with --provider openai. A hosted run sends prompts and
selected observations to the configured service and may incur charges. Do not
submit sensitive information. This single-request local server is not designed for
public deployment or multi-user authentication.

```sh
python -m unittest discover -s tests -v
```

The interface regression fixtures use a disposable loopback server and the offline mock.
They do not require a live model or make hosted inference calls.


## Phase 10 — Data quality, bias and privacy

Review prepared fixtures before relying on any training or validation result:

```sh
python -m generative_ai_studio audit-data --data artifacts/datasets
```

The audit is read-only. It validates JSONL schema, pixel ranges, IDs, content
duplicates, train/validation overlap, manifest counts and recognized sensitive
patterns. Only aggregate counts and issue codes are printed. Exit status 2
indicates a failed audit; exit status 0 means no configured checks failed.

Image label counts and the minority-to-majority ratio expose representation
imbalances. Balanced synthetic labels do not establish demographic fairness.
Duplicate fingerprints detect exact or normalized content, not semantic leakage.
The tiny corpus has no representative demographic data; societal bias requires
appropriate consented evaluation data and additional output-level analysis.

The hosted adapter rejects recognizable email, credential, key and formatted
phone patterns in prompt and instructions before invoking the SDK. This also
covers agent-context requests. The detector is heuristic: it may miss sensitive
information or block benign content. Never submit real private data. The local
and mock providers remain offline. No raw matches are included in diagnostics.
The audit does not claim anonymization, regulatory compliance or zero retention.

Regression fixtures describe the intended failure and success paths using
synthetic records and fake clients. No live hosted requests are necessary.


## Phase 11 — Computational performance, ethics and output evaluation

Run the offline fixture benchmark or the trained local Transformer:

```sh
python -m generative_ai_studio benchmark --provider mock --repeats 3
python -m generative_ai_studio benchmark --provider local --repeats 3 --max-tokens 32
python -m generative_ai_studio evaluate --artifact-root artifacts
```

The benchmark measures successful generation latency after one warmup and
excludes checkpoint loading. It reports p50/p95 milliseconds, failure counts,
completion status and tokens per second only when token usage is available.
Compare runs on the same machine with the same checkpoint, prompts, token
budget and seed. A mock measures fixture overhead only. The local model is a
tiny continuation model, not a general reasoning assistant. No hosted calls
are made by the benchmark command.

The read-only evaluator summarizes saved VAE/GAN pixel vectors and bigram/
Transformer continuations. Checkpoint file sizes describe disk footprint,
not peak RAM or accelerator memory. Exact duplicates, flat images and
lexical repetition are diagnostic signals, not image quality or truth scores.
Missing or invalid sample files are reported as unavailable; exit 2 means
the evaluation was incomplete. Reports do not contain raw generated text.

### Human review before deployment

- Review synthetic prompt/output pairs for factual accuracy and misleading claims.
- Inspect varied, appropriately consented evaluation cases for stereotypes and
  unequal treatment. Paired cases alone cannot establish demographic fairness.
- Check generated images for implausibility, harmful content and originality.
- Inspect privacy flags locally; absence of a flag is not proof of privacy.
- Disclose model identity, data limitations and uncertainty to users.
- Do not use the educational results for consequential decisions without
  domain-specific independent evaluation.

These are review requirements, not certified results. The automated metrics
do not establish ethical suitability, representativeness or production readiness.
Regression fixtures are supplied for the final testing phase; replay commands
and terminal outputs are illustrative rather than executed measurements.


## Phase 12 — Integrated dashboard and final testing

Run the existing application from this source checkout:

```sh
python -m generative_ai_studio prepare-data
python -m generative_ai_studio serve --provider mock --port 8765
```

Open http://127.0.0.1:8765. The dashboard below the text and agent workspaces
shows dataset audit results, model sample coverage, selected final-epoch
metrics, aggregate diagnostics and required human review. Train the four
educational models using their earlier commands to populate saved reports.
Missing artifacts remain visibly unavailable. Refreshing does not train models.

GET /api/dashboard is read-only; POST /api/benchmark accepts only an empty
JSON object and runs a fixed offline batch. The benchmark is unavailable
for hosted providers. It reports real timings only when actually run;
mock latency measures fixture overhead. Missing tokens remain unavailable.

Final regression commands:

```sh
python -m unittest discover -s tests -v
python -m pip install -e ".[models]"
python -m unittest discover -s tests -v
```

The second run requires PyTorch and covers the optional model-training tests.
Hosted provider tests use fake SDK clients; no live API call is required.
Manually review the local UI on narrow and wide screens and confirm the
dataset audit, failed-report behavior, benchmark availability and agent
trace. This educational project is not a production deployment or a safety
certification. The replay timestamps, simulated Git commands and earlier
phase outputs are illustrative; any actual test evidence is identified separately.


### Actual Phase 12 verification (Python 3.12, offline)

- Standard-library unittest discovery: 81 tests collected; 63 passed,
  18 skipped because PyTorch is not installed; zero failures or errors.
- Python source compilation and browser JavaScript syntax checks passed.
- Prepared synthetic dataset audit passed with no configured issue codes.
- Offline mock benchmark completed all four requests; token throughput remained null.
- No model training, hosted inference or visual browser inspection was executed.

Install the models extra and rerun discovery to exercise the skipped tests
before treating the full model stack as runtime-verified.

