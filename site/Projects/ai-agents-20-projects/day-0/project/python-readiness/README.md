# Python readiness lab
This disposable lab verifies the Python 3.12 runtime and virtual environment before agent development.
## Run locally
1. Install uv from https://docs.astral.sh/uv/getting-started/installation/.
2. Run `uv python install 3.12`.
3. Run `uv sync --locked` from this directory.
4. Run `uv run --locked python main.py`.
5. Run `uv run --locked python -m pytest -q`.
## Expected behavior
A ready environment prints Python 3.12, an isolated environment and Ready: True; the test suite checks four decisions.
Keep .venv and real environment files local. Review staged files before publishing.
