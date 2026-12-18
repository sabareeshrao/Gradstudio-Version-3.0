# Demo recording plan (60–90 seconds)
## Before recording
- Run `uv sync --locked`, `uv run --locked python -m pytest -q` and `uv run --locked python evals/report.py`.
- Start `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`.
- Open the UI and keep `results.md` and a clean terminal ready. Hide any keys or unrelated personal data.
## Suggested sequence
| Time | Show | Explain |
|---|---|---|
| 0–10 s | Title and problem | One core agent shared by API and UI. |
| 10–30 s | Ask `What is uv?` | Show the exact fixture answer and evidence ID. |
| 30–45 s | Ask `What is the population of Mars?` | Unknown input returns no evidence, not a fabricated citation. |
| 45–65 s | Open `results.md` | Four synthetic cases; all three measured contracts 4/4. |
| 65–85 s | Show architecture and limitations | No live model or baseline; explain what Day 1 adds. |
## After recording
- Review the recording for private data, broken links and mismatched metrics; add the actual GIF/video path to the README only after it exists.
- For later live projects, use a sanitized trace showing the real tool path or decision flow; never substitute a synthetic trace without labeling it.
