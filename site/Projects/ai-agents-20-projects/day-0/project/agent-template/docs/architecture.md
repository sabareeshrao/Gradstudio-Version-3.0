# Architecture
```mermaid
flowchart TD
  API[FastAPI] --> Core[Shared agent core]
  UI[Streamlit] --> Core
  Evals[Evaluation runner] --> Core
  Core --> Tool[Deterministic lookup]
  Tool --> Response[Typed response]
```
The package owns decisions and the typed contract. Adapters handle I/O. The fixture has no LLM, vector database, credentials or external network requests.
