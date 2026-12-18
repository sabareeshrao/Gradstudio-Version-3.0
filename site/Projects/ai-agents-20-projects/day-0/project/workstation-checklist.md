# Day 0 — Workstation inspection
Purpose: prepare a private workspace for 20 independent AI agent projects.
Primary path: Windows PowerShell; use platform-specific terminals on macOS/Linux.
- [ ] Record OS, architecture and shell version locally.
- [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly.
- [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5.
- [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are pending setup.
- [ ] Verify the workspace root; keep each project in its own subdirectory.
- macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`.
- Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`.
- Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace.
- Never commit personal machine inventory, API keys, tokens, or a populated `.env`.
- Record unresolved items privately and revisit them during their corresponding phase.
Next: install or reuse uv and establish the managed Python 3.12 environment in Phase 2.
