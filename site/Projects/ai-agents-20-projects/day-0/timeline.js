export const project = {
  "name": "ai-engineering-setup",
  "startMinute": 540,
  "plannedPhaseCount": 10,
  "plannedPhases": [
    "Workstation Inspection",
    "Python & Dependency Management",
    "Git & GitHub",
    "Development Workspace",
    "Container Infrastructure",
    "Cloud AI Services",
    "Observability & Local AI",
    "Supporting Toolchain",
    "Reusable Project Foundation",
    "Engineering & Portfolio Standards"
  ],
  "chapterStarts": {
    "1": [
      [
        1,
        "Establish the workstation baseline"
      ],
      [
        9,
        "Discover existing tools without installing anything"
      ],
      [
        14,
        "Create a private workspace and record the checks"
      ],
      [
        32,
        "Readiness review and phase handoff"
      ]
    ],
    "2": [
      [
        34,
        "Install and verify the Python toolchain"
      ],
      [
        41,
        "Create the isolated practice project"
      ],
      [
        48,
        "Manage and lock development dependencies"
      ],
      [
        58,
        "Build a minimal runtime readiness check"
      ],
      [
        78,
        "Test positive and negative cases"
      ],
      [
        92,
        "Verify reproducibility and hand off to Git"
      ]
    ],
    "3": [
      [
        96,
        "Install and verify source-control tools"
      ],
      [
        101,
        "Initialize the existing readiness lab and protect local files"
      ],
      [
        113,
        "Stage and commit the tested foundation"
      ],
      [
        119,
        "Write a run guide on a feature branch"
      ],
      [
        139,
        "Practice a remote and rebuild a clean clone"
      ],
      [
        150,
        "Prepare GitHub authentication and publication"
      ]
    ],
    "4": [
      [
        158,
        "Open the existing Git repository in VS Code"
      ],
      [
        164,
        "Install and recommend the editor extensions"
      ],
      [
        178,
        "Align the editor, terminal and test runner"
      ],
      [
        193,
        "Configure a reproducible debugging session"
      ],
      [
        212,
        "Prepare a Jupyter experiment and handle missing dependencies"
      ],
      [
        242,
        "Review and commit the portable workspace"
      ]
    ],
    "5": [
      [
        248,
        "Check virtualization and Docker prerequisites"
      ],
      [
        255,
        "Install Docker Desktop and validate the engine"
      ],
      [
        264,
        "Define precisely what may enter the image"
      ],
      [
        273,
        "Build a reusable, non-root Python runtime image"
      ],
      [
        290,
        "Describe repeatable container runs with Compose"
      ],
      [
        305,
        "Verify source and production dependencies without fabricating Docker results"
      ],
      [
        314,
        "Commit the container foundation and hand off to cloud services"
      ]
    ],
    "6": [
      [
        319,
        "Choose providers and configure spending boundaries"
      ],
      [
        326,
        "Create the public configuration contract and protect real secrets"
      ],
      [
        337,
        "Build a validation-first cloud readiness command"
      ],
      [
        409,
        "Prove the request policy with offline tests"
      ],
      [
        456,
        "Run offline validation and document optional live checks"
      ],
      [
        461,
        "Commit the public contract and preserve the local security boundary"
      ]
    ],
    "7": [
      [
        466,
        "Choose an observability boundary and prepare tracing configuration"
      ],
      [
        486,
        "Prepare Ollama and the two distinct local model roles"
      ],
      [
        494,
        "Build a traced local AI readiness command"
      ],
      [
        578,
        "Test the local trace and embedding contracts"
      ],
      [
        623,
        "Run the fixture and prepare the optional real local smoke check"
      ],
      [
        628,
        "Commit the observability and local AI foundation"
      ]
    ],
    "8": [
      [
        633,
        "Prepare a supported Node.js toolchain"
      ],
      [
        639,
        "Review and pin the MCP Inspector package before Day 14"
      ],
      [
        643,
        "Install and verify the native media toolchain"
      ],
      [
        647,
        "Build a reproducible toolchain and media smoke command"
      ],
      [
        697,
        "Test the media acceptance contract"
      ],
      [
        720,
        "Clone and inspect the original 500 AI Agents source once"
      ],
      [
        727,
        "Record baseline provenance without inventing benchmark results"
      ],
      [
        741,
        "Commit the supporting toolchain and prepare the reusable foundation"
      ]
    ],
    "9": [
      [
        746,
        "Create a clean, reusable project instead of extending the readiness lab"
      ],
      [
        775,
        "Package the core and define the typed request/response contract"
      ],
      [
        826,
        "Implement the deterministic tool, prompts and shared agent"
      ],
      [
        850,
        "Expose the same core through HTTP and Streamlit"
      ],
      [
        886,
        "Build a reusable evaluation dataset and runner"
      ],
      [
        932,
        "Test the agent, API and Streamlit adapter"
      ],
      [
        1012,
        "Prepare an API container and document the architecture"
      ],
      [
        1083,
        "Verify and commit the reusable template"
      ]
    ],
    "10": [
      [
        1090,
        "Start the final acceptance review with real evidence"
      ],
      [
        1094,
        "Turn evaluation records into measured, auditable results"
      ],
      [
        1159,
        "Make the repository readable to another engineer"
      ],
      [
        1190,
        "Create reusable engineering and release standards"
      ],
      [
        1264,
        "Commit the evidence and reproduce everything in a clean clone"
      ],
      [
        1279,
        "Record the final workstation gates and Day 1 handoff"
      ]
    ]
  },
  "stages": [
    {
      "id": 1,
      "title": "Workstation Inspection",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location",
          "label": "Identify the current working directory",
          "output": "Path\n----\nC:\\Users\\Learner (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, OSArchitecture",
          "label": "Identify the operating system and architecture",
          "output": "Caption                    Version       OSArchitecture\nMicrosoft Windows 11       10.0.x        64-bit (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "$PSVersionTable.PSVersion",
          "label": "Confirm the PowerShell version",
          "output": "Major  Minor  Patch\n7      4      0 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors",
          "label": "Inspect CPU resources",
          "output": "Name                   NumberOfCores  NumberOfLogicalProcessors\nExample CPU            8              16 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_ComputerSystem | Select-Object @{N='RAM_GiB';E={[math]::Round($_.TotalPhysicalMemory / 1GB,1)}}",
          "label": "Measure installed memory",
          "output": "RAM_GiB\n-------\n16.0 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-PSDrive -PSProvider FileSystem | Select-Object Name, @{N='Free_GiB';E={[math]::Round($_.Free / 1GB,1)}}",
          "label": "Inspect free disk space",
          "output": "Name   Free_GiB\nC      120.5 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-ComputerInfo -Property HyperVisorPresent,HyperVRequirementVirtualizationFirmwareEnabled",
          "label": "Inspect virtualization signals",
          "output": "HyperVisorPresent                         : True\nHyperVRequirementVirtualizationFirmwareEnabled : (not reported; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "wsl --status",
          "label": "Check Windows Subsystem for Linux status",
          "output": "Default Version: 2 (illustrative; installations vary)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command python,py,uv -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover Python and uv commands",
          "output": "Name        CommandType\npython.exe  Application\npy.exe      Application\n(uv not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "python --version",
          "label": "Check the resolved Python version",
          "output": "Python 3.11.x (illustrative; existing installation)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command git,gh,code -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover source-control and editor tools",
          "output": "Name     CommandType\ngit.exe  Application\ncode.cmd Application\n(gh not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker,ollama -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover container and local-model clients",
          "output": "(No matching commands in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command node,ffmpeg -ErrorAction SilentlyContinue | Select-Object Name,CommandType",
          "label": "Discover supporting toolchain commands",
          "output": "Name     CommandType\nnode.exe Application\n(ffmpeg not found in illustrative shell)"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path \"$HOME\\ai-agents-workspace\" -Force | Out-Null",
          "label": "Create the shared workspace root",
          "output": "(No output; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Enter the shared workspace",
          "output": "(No output; illustrative)"
        },
        {
          "kind": "terminal",
          "command": "Get-Location",
          "label": "Verify the workspace location",
          "output": "C:\\Users\\Learner\\ai-agents-workspace (illustrative)"
        },
        {
          "kind": "create",
          "file": "workstation-checklist.md",
          "language": "markdown",
          "command": "if (-not (Test-Path .\\workstation-checklist.md)) { New-Item -ItemType File -Path .\\workstation-checklist.md }",
          "label": "Create the workstation checklist",
          "output": "workstation-checklist.md (illustrative)"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 0,
          "text": "# Day 0 — Workstation inspection",
          "label": "Write checklist: Day 0 — Workstation inspection"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 1,
          "text": "Purpose: prepare a private workspace for 20 independent AI agent projects.",
          "label": "Write checklist: Purpose: prepare a private workspace for 20 independent AI agent projects."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 2,
          "text": "Primary path: Windows PowerShell; use platform-specific terminals on macOS/Linux.",
          "label": "Write checklist: Primary path: Windows PowerShell; use platform-specific terminals on macOS/Linux."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 3,
          "text": "- [ ] Record OS, architecture and shell version locally.",
          "label": "Write checklist: [ ] Record OS, architecture and shell version locally."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 4,
          "text": "- [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly.",
          "label": "Write checklist: [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 5,
          "text": "- [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5.",
          "label": "Write checklist: [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 6,
          "text": "- [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are pending setup.",
          "label": "Write checklist: [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are"
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 7,
          "text": "- [ ] Verify the workspace root; keep each project in its own subdirectory.",
          "label": "Write checklist: [ ] Verify the workspace root; keep each project in its own subdirectory."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 8,
          "text": "- macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`.",
          "label": "Write checklist: macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 9,
          "text": "- Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`.",
          "label": "Write checklist: Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 10,
          "text": "- Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace.",
          "label": "Write checklist: Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 11,
          "text": "- Never commit personal machine inventory, API keys, tokens, or a populated `.env`.",
          "label": "Write checklist: Never commit personal machine inventory, API keys, tokens, or a populated `.env`."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 12,
          "text": "- Record unresolved items privately and revisit them during their corresponding phase.",
          "label": "Write checklist: Record unresolved items privately and revisit them during their corresponding phase."
        },
        {
          "kind": "add",
          "file": "workstation-checklist.md",
          "at": 13,
          "text": "Next: install or reuse uv and establish the managed Python 3.12 environment in Phase 2.",
          "label": "Write checklist: Next: install or reuse uv and establish the managed Python 3.12 environment in Phase 2."
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\workstation-checklist.md",
          "label": "Review the complete checklist",
          "output": "# Day 0 — Workstation inspection\nPurpose: prepare a private workspace for 20 independent AI agent projects.\nPrimary path: Windows PowerShell; use platform-specific terminals on macOS/Linux.\n- [ ] Record OS, architecture and shell version locally.\n- [ ] Inspect CPU cores, installed RAM and available disk space; choose workloads accordingly.\n- [ ] Check virtualization and WSL status on Windows; defer changes to Phase 5.\n- [ ] Inventory python, py, uv, git, gh, code, docker, ollama, node and ffmpeg; missing tools are pending setup.\n- [ ] Verify the workspace root; keep each project in its own subdirectory.\n- macOS: use `sw_vers`, `uname -m`, `sysctl -n hw.ncpu`, `sysctl -n hw.memsize`, `df -h .`.\n- Linux: use `cat /etc/os-release`, `uname -m`, `nproc`, `free -h`, `df -h .`.\n- Unix shells: use `command -v` to check each executable and `pwd` to verify the workspace.\n- Never commit personal machine inventory, API keys, tokens, or a populated `.env`.\n- Record unresolved items privately and revisit them during their corresponding phase.\nNext: install or reuse uv and establish the managed Python 3.12 environment in Phase 2.\n(illustrative readback)"
        },
        {
          "kind": "terminal",
          "command": "Test-Path .\\workstation-checklist.md -PathType Leaf",
          "label": "Confirm the checklist file exists",
          "output": "True (illustrative; verify on your machine)"
        }
      ]
    },
    {
      "id": 2,
      "title": "Python & Dependency Management",
      "actions": [
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Resume the workspace from Phase 1",
          "output": "(Illustrative: current directory set)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command uv -ErrorAction SilentlyContinue",
          "label": "Check whether uv is already available",
          "output": "(Illustrative: no uv command found)"
        },
        {
          "kind": "terminal",
          "command": "winget show --id astral-sh.uv -e",
          "label": "Inspect the exact uv package in WinGet",
          "output": "(Illustrative: uv package details; verify publisher and source)"
        },
        {
          "kind": "terminal",
          "command": "winget install --id astral-sh.uv -e",
          "label": "Install uv if it is missing",
          "output": "(Illustrative: WinGet installs uv; user reviews prompts and reopens shell if needed)"
        },
        {
          "kind": "terminal",
          "command": "uv --version",
          "label": "Verify the uv executable runs",
          "output": "uv 0.13.9 (authoring environment; actual learner version may differ)"
        },
        {
          "kind": "terminal",
          "command": "uv python install 3.12",
          "label": "Provision Python 3.12 with uv",
          "output": "(Illustrative: uv downloads or reports an installed Python 3.12 interpreter)"
        },
        {
          "kind": "terminal",
          "command": "uv python find 3.12",
          "label": "Locate a compatible Python interpreter",
          "output": "(Illustrative: path to a compatible Python 3.12 executable)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location \"$HOME\\ai-agents-workspace\"",
          "label": "Return to the shared workspace before creating the lab",
          "output": "(Illustrative: workspace selected)"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path python-readiness -Force | Out-Null",
          "label": "Create a dedicated Python readiness lab",
          "output": "(Illustrative: directory created)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location .\\python-readiness",
          "label": "Enter the readiness project",
          "output": "(Illustrative: entered python-readiness)"
        },
        {
          "kind": "create",
          "file": "python-readiness/pyproject.toml",
          "language": "toml",
          "command": "uv init --bare --vcs none --python 3.12 --no-workspace --name python-readiness",
          "label": "Initialize the project metadata",
          "output": "Initialized project `python-readiness` (observed in authoring environment)",
          "generatedLines": [
            "[project]",
            "name = \"python-readiness\"",
            "version = \"0.1.0\"",
            "requires-python = \">=3.12\"",
            "dependencies = []"
          ]
        },
        {
          "kind": "create",
          "file": "python-readiness/.python-version",
          "language": "text",
          "command": "uv python pin 3.12",
          "label": "Pin the project interpreter to Python 3.12",
          "output": "Pinned `.python-version` to `3.12` (observed in authoring environment)",
          "generatedLines": [
            "3.12"
          ]
        },
        {
          "kind": "terminal",
          "command": "uv venv --python 3.12",
          "label": "Create the project-local virtual environment",
          "output": "(Illustrative: Creating virtual environment at .venv)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe -c \"import sys; print(sys.version.split()[0]); print(sys.prefix != sys.base_prefix)\"",
          "label": "Verify the isolated Windows interpreter directly",
          "output": "(Illustrative: 3.12.x\nTrue; authoring Linux environment verified Python 3.12.16 and isolation)"
        },
        {
          "kind": "create",
          "file": "python-readiness/uv.lock",
          "language": "toml",
          "command": "uv add --dev pytest",
          "label": "Add pytest and capture the generated lockfile",
          "output": "Resolved 7 packages; installed 5 on Linux (authoring verification). Platform-specific packages may differ.",
          "generatedLines": [
            "version = 1",
            "revision = 5",
            "requires-python = \">=3.12\"",
            "",
            "[[package]]",
            "name = \"colorama\"",
            "version = \"0.4.6\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/d8/53/6f443c9a4a8358a93a6792e2acffb9d9d5cb0a5cfd8802644b7b1c9a02e4/colorama-0.4.6.tar.gz\", hash = \"sha256:08695f5cb7ed6e0531a20572697297273c47b8cae5a63ffc6d6ed5c201be6e44\", size = 27697, upload-time = \"2022-10-25T02:36:22.414Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/d1/d6/3965ed04c63042e047cb6a3e6ed1a63a35087b6a609aa3a15ed8ac56c221/colorama-0.4.6-py2.py3-none-any.whl\", hash = \"sha256:4f1d9991f5acc0ca119f9d443620b77f9d6b33703e51011c16baf57afb285fc6\", size = 25335, upload-time = \"2022-10-25T02:36:20.889Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"iniconfig\"",
            "version = \"2.3.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/01/e1/2069291243c926a2ff1cd706c7f3eeb9b62144bf60f77c9fb9ff2fb26bd3/iniconfig-2.3.1.tar.gz\", hash = \"sha256:67f4b9c50da0dedf52af349e7749a80a9057a5031199791b906c3bb3ae878960\", size = 21209, upload-time = \"2026-10-06T22:48:38.076Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/56/43/4ca9e49d27a1fcf6bece6f6aec0ea46bb9112489b93d4b688fb415457bdb/iniconfig-2.3.1-py3-none-any.whl\", hash = \"sha256:9121e2c1fdb355232495be3194c8dfe87ccc2d5dee45947b78e68f499790d7a7\", size = 7552, upload-time = \"2026-10-06T22:48:36.959Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"packaging\"",
            "version = \"26.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/c3/75/ffb1dc0ed12352139fb4ca0e3fde4325a23e3d0f3f40efe89717bc4f557b/packaging-26.4.tar.gz\", hash = \"sha256:c4b671c41ddb9bf26e543c37723610d28fb6bf7affc4da17cf048d419d2c062a\", size = 355877, upload-time = \"2026-11-23T21:44:11.152Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/ba/7b/5504f91c9c2733f693d7759e50ede5d27119d4da7e5836c46d3b5ff81d56/packaging-26.4-py3-none-any.whl\", hash = \"sha256:81383611a09c1bc0b08b76e0fd5829d7c6824c65b27a6aee339da133f4233ea2\", size = 140049, upload-time = \"2026-11-23T21:44:09.531Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pluggy\"",
            "version = \"1.7.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/bf/db/7fc19e6f2dc92a966727031389fc2e08b558f0f25eb7403c1119ad4713cd/pluggy-1.7.0.tar.gz\", hash = \"sha256:d1eaa46ebb595891b860ab086b4d09c8588af65ebd4361b8e8f4bb8920b90ba8\", size = 123304, upload-time = \"2026-10-15T09:50:58.343Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/40/9e/2b38731e0fc536806f16490e1a12d7f0dc2a1235aa8cc07bcc75416a7daa/pluggy-1.7.0-py3-none-any.whl\", hash = \"sha256:7dd7b0d8832ba3cb632c306926ded123429211b83641b35dc5c41ad2d34f9bec\", size = 27082, upload-time = \"2026-10-15T09:50:56.808Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pygments\"",
            "version = \"2.21.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/49/2e/ced460408999b33da6b31b0021b0f37d329e202d4169aeb164493778f25b/pygments-2.21.0.tar.gz\", hash = \"sha256:610ca751c9bc2492b38eb9a38a7fbc93edbbb2d7182edaf34e66ae493dee5c8c\", size = 5005329, upload-time = \"2026-08-17T08:02:48.824Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/71/46/17f022dd3e953bf20a04a028a21ec746d942f8d2af30fa0f124fa0e6a684/pygments-2.21.0-py3-none-any.whl\", hash = \"sha256:2363c69b61c4a97c838da3b130dcd6468f4848992b21a82f2a63ec34377137d9\", size = 1250147, upload-time = \"2026-08-17T08:02:44.912Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pytest\"",
            "version = \"9.2.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"colorama\", marker = \"sys_platform == 'win32'\" },",
            "    { name = \"iniconfig\" },",
            "    { name = \"packaging\" },",
            "    { name = \"pluggy\" },",
            "    { name = \"pygments\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/79/42/bb4641652e58dedeac2ec51abc1f8cae4fee4ec63899a0999016229a0f2a/pytest-9.2.0.tar.gz\", hash = \"sha256:97c4f3b1f3c7414aa36465e09b8220f1d03627993bd51b1282e193753c80557b\", size = 1797555, upload-time = \"2026-10-27T21:30:20.728Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/51/39/1f5d8c8877a0fa327db959c19341d4be61660de1ab6b7391f9eb805bcd67/pytest-9.2.0-py3-none-any.whl\", hash = \"sha256:07acdcf88ec174f907dc01af70bf52d49b014bbab03faeeade31c96b18c2e588\", size = 411776, upload-time = \"2026-10-27T21:30:19.131Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"python-readiness\"",
            "version = \"0.1.0\"",
            "source = { virtual = \".\" }",
            "",
            "[package.dev-dependencies]",
            "dev = [",
            "    { name = \"pytest\" },",
            "]",
            "",
            "[package.metadata]",
            "",
            "[package.metadata.requires-dev]",
            "dev = [{ name = \"pytest\", specifier = \">=9.2.0\" }]"
          ],
          "generatedAppend": {
            "file": "python-readiness/pyproject.toml",
            "lines": [
              "",
              "[dependency-groups]",
              "dev = [",
              "    \"pytest>=9.2.0\",",
              "]"
            ]
          }
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\pyproject.toml",
          "label": "Review the declared development dependency",
          "output": "[project]\nname = \"python-readiness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12\"\ndependencies = []\n\n[dependency-groups]\ndev = [\n    \"pytest>=9.2.0\",\n]\n(authoring snapshot)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content .\\uv.lock -TotalCount 12",
          "label": "Inspect the lockfile structure",
          "output": "(Illustrative: lock format version, requires-python and the first package record)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Verify that the lockfile is current",
          "output": "Resolved 7 packages; exit 0 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Synchronize the environment using the existing resolution",
          "output": "Resolved 7 packages; checked 5 installed packages (authoring environment)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.gitignore",
          "language": "text",
          "command": "if (-not (Test-Path .\\.gitignore)) { New-Item -ItemType File -Path .\\.gitignore }",
          "label": "Create local-artifact exclusion rules",
          "output": "(Illustrative: new .gitignore file)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 0,
          "text": ".venv/",
          "label": "Write .gitignore: .venv/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 1,
          "text": "__pycache__/",
          "label": "Write .gitignore: __pycache__/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 2,
          "text": ".pytest_cache/",
          "label": "Write .gitignore: .pytest_cache/"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 3,
          "text": ".env",
          "label": "Write .gitignore: .env"
        },
        {
          "kind": "create",
          "file": "python-readiness/main.py",
          "language": "python",
          "command": "if (-not (Test-Path .\\main.py)) { New-Item -ItemType File -Path .\\main.py }",
          "label": "Create a runtime check program",
          "output": "(Illustrative: main.py created)"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 0,
          "text": "import sys",
          "label": "Write main.py: import sys"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 1,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 2,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 3,
          "text": "def is_ready(version: tuple[int, int], isolated: bool) -> bool:",
          "label": "Write main.py: def is_ready(version: tuple[int, int], isolated: bool) -> bool:"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 4,
          "text": "    return version == (3, 12) and isolated",
          "label": "Write main.py: return version == (3, 12) and isolated"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 5,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 6,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 7,
          "text": "def main() -> int:",
          "label": "Write main.py: def main() -> int:"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 8,
          "text": "    version = sys.version_info[:2]",
          "label": "Write main.py: version = sys.version_info[:2]"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 9,
          "text": "    isolated = sys.prefix != sys.base_prefix",
          "label": "Write main.py: isolated = sys.prefix != sys.base_prefix"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 10,
          "text": "    print(f\"Python {version[0]}.{version[1]}\")",
          "label": "Write main.py: print(f\"Python {version[0]}.{version[1]}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 11,
          "text": "    print(f\"Virtual environment: {isolated}\")",
          "label": "Write main.py: print(f\"Virtual environment: {isolated}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 12,
          "text": "    ready = is_ready(version, isolated)",
          "label": "Write main.py: ready = is_ready(version, isolated)"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 13,
          "text": "    print(f\"Ready: {ready}\")",
          "label": "Write main.py: print(f\"Ready: {ready}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 14,
          "text": "    return 0 if ready else 1",
          "label": "Write main.py: return 0 if ready else 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 15,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 16,
          "text": "",
          "label": "Separate logical blocks in main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 17,
          "text": "if __name__ == \"__main__\":",
          "label": "Write main.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/main.py",
          "at": 18,
          "text": "    raise SystemExit(main())",
          "label": "Write main.py: raise SystemExit(main())"
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path tests -Force | Out-Null",
          "label": "Create a dedicated test directory",
          "output": "(Illustrative: tests directory created)"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_main.py",
          "language": "python",
          "command": "if (-not (Test-Path .\\tests\\test_main.py)) { New-Item -ItemType File -Path .\\tests\\test_main.py }",
          "label": "Create readiness regression tests",
          "output": "(Illustrative: test_main.py created)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 0,
          "text": "import pytest",
          "label": "Write tests/test_main.py: import pytest"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 1,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 2,
          "text": "from main import is_ready",
          "label": "Write tests/test_main.py: from main import is_ready"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 3,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 4,
          "text": "",
          "label": "Separate logical blocks in tests/test_main.py"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 5,
          "text": "@pytest.mark.parametrize(",
          "label": "Write tests/test_main.py: @pytest.mark.parametrize("
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 6,
          "text": "    \"version, isolated, expected\",",
          "label": "Write tests/test_main.py: \"version, isolated, expected\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 7,
          "text": "    [((3, 12), True, True), ((3, 12), False, False),",
          "label": "Write tests/test_main.py: [((3, 12), True, True), ((3, 12), False, False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 8,
          "text": "     ((3, 11), True, False), ((3, 13), True, False)],",
          "label": "Write tests/test_main.py: ((3, 11), True, False), ((3, 13), True, False)],"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 9,
          "text": ")",
          "label": "Write tests/test_main.py: )"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 10,
          "text": "def test_is_ready(version, isolated, expected):",
          "label": "Write tests/test_main.py: def test_is_ready(version, isolated, expected):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_main.py",
          "at": 11,
          "text": "    assert is_ready(version, isolated) is expected",
          "label": "Write tests/test_main.py: assert is_ready(version, isolated) is expected"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Run the readiness checker from the locked environment",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(exit 0; observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the four readiness tests",
          "output": "....                                                                     [100%]\n4 passed (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Recheck that source edits did not change the locked dependency contract",
          "output": "Resolved 7 packages in 1ms (authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "Get-ChildItem -Force -Name",
          "label": "Review the lab before Phase 3",
          "output": "(Illustrative: .gitignore, .python-version, .venv, main.py, pyproject.toml, tests, uv.lock and generated caches)"
        }
      ]
    },
    {
      "id": 3,
      "title": "Git & GitHub",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Command git, gh -ErrorAction SilentlyContinue",
          "label": "Locate Git and GitHub CLI",
          "output": "(Illustrative: git.exe and gh.exe found, or a missing command is omitted.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Git.Git",
          "label": "Install Git only if the command is missing",
          "output": "(Illustrative, conditional: install succeeds; restart terminal if needed.)"
        },
        {
          "kind": "terminal",
          "command": "git --version",
          "label": "Confirm Git is usable",
          "output": "git version 2.56.1 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id GitHub.cli",
          "label": "Install GitHub CLI if missing",
          "output": "(Illustrative, conditional: install succeeds.)"
        },
        {
          "kind": "terminal",
          "command": "gh --version",
          "label": "Verify the GitHub CLI executable",
          "output": "(Illustrative: gh version information.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Location; Get-ChildItem -Force -Name",
          "label": "Confirm the current Python readiness directory",
          "output": "(Illustrative: the python-readiness folder and its Phase 2 files.)"
        },
        {
          "kind": "terminal",
          "command": "git rev-parse --show-toplevel",
          "label": "Check whether the folder is already inside a repository",
          "output": "fatal: not a git repository (expected for the disposable lab before initialization)"
        },
        {
          "kind": "terminal",
          "command": "git init -b main",
          "label": "Initialize the lab repository with main",
          "output": "Initialized empty Git repository in python-readiness/.git/ (illustrative path)"
        },
        {
          "kind": "terminal",
          "command": "git config --local user.name \"Your Name\"",
          "label": "Set the repository-local commit author",
          "output": "(Illustrative: no output; replace Your Name.)"
        },
        {
          "kind": "terminal",
          "command": "git config --local user.email \"YOUR_VERIFIED_NOREPLY_EMAIL\"",
          "label": "Set the repository-local author email",
          "output": "(Illustrative: no output; replace with your GitHub no-reply email or appropriate verified email.)"
        },
        {
          "kind": "terminal",
          "command": "git config --local --get user.name; git config --local --get user.email",
          "label": "Check the author configuration",
          "output": "(Illustrative: your configured name and email.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the untracked files",
          "output": "?? .gitignore\n?? .python-version\n?? main.py\n?? pyproject.toml\n?? tests/test_main.py\n?? uv.lock"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 4,
          "text": ".env.*",
          "label": "Write .gitignore: .env.*"
        },
        {
          "kind": "add",
          "file": "python-readiness/.gitignore",
          "at": 5,
          "text": "!.env.example",
          "label": "Write .gitignore: !.env.example"
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .env.local)) { Set-Content -Path .env.local -Value 'DEMO_PLACEHOLDER=not-a-secret' }",
          "label": "Create an inert local override to test the rule",
          "output": "(Illustrative: a local ignored file containing only a fake value; not included in the replay source.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .venv/ .env .env.local",
          "label": "Verify ignore rules before staging",
          "output": " .gitignore:1:.venv/    .venv/\n.gitignore:4:.env    .env\n.gitignore:5:.env.*    .env.local (illustrative paths)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Recheck exactly what Git can see",
          "output": "?? .gitignore\n?? .python-version\n?? main.py\n?? pyproject.toml\n?? tests/test_main.py\n?? uv.lock"
        },
        {
          "kind": "terminal",
          "command": "git add -- .gitignore .python-version pyproject.toml uv.lock main.py tests/test_main.py",
          "label": "Stage the six intended files",
          "output": "(Illustrative: no output.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only",
          "label": "Review the names of staged files",
          "output": ".gitignore\n.python-version\nmain.py\npyproject.toml\ntests/test_main.py\nuv.lock"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Review the size of the proposed commit",
          "output": "6 files changed (illustrative summary)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached",
          "label": "Inspect the actual staged content",
          "output": "(Illustrative: unified diff for the six intended files; no secrets.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Set up reproducible Python readiness lab\"",
          "label": "Record the initial baseline commit",
          "output": "[main (root-commit) 4f3cc60] Set up reproducible Python readiness lab\n6 files changed (authoring lab; your hash differs)"
        },
        {
          "kind": "terminal",
          "command": "git status --short; git log -1 --oneline",
          "label": "Verify the commit and clean working tree",
          "output": "4f3cc60 Set up reproducible Python readiness lab (authoring lab)"
        },
        {
          "kind": "terminal",
          "command": "git switch -c docs/run-guide",
          "label": "Create and enter the documentation branch",
          "output": "Switched to a new branch 'docs/run-guide'"
        },
        {
          "kind": "create",
          "file": "python-readiness/README.md",
          "command": "if (-not (Test-Path .\\README.md)) { New-Item -ItemType File -Path .\\README.md }",
          "label": "Create README.md in the lab",
          "output": "(Illustrative: empty README.md created.)",
          "language": "markdown"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 0,
          "text": "# Python readiness lab",
          "label": "Write README.md: # Python readiness lab"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 1,
          "text": "This disposable lab verifies the Python 3.12 runtime and virtual environment before agent development.",
          "label": "Write README.md: This disposable lab verifies the Python 3.12 runtime and virtual environment before agent development."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 2,
          "text": "## Run locally",
          "label": "Write README.md: ## Run locally"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 3,
          "text": "1. Install uv from https://docs.astral.sh/uv/getting-started/installation/.",
          "label": "Write README.md: 1. Install uv from https://docs.astral.sh/uv/getting-started/installation/."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 4,
          "text": "2. Run `uv python install 3.12`.",
          "label": "Write README.md: 2. Run `uv python install 3.12`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 5,
          "text": "3. Run `uv sync --locked` from this directory.",
          "label": "Write README.md: 3. Run `uv sync --locked` from this directory."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 6,
          "text": "4. Run `uv run --locked python main.py`.",
          "label": "Write README.md: 4. Run `uv run --locked python main.py`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 7,
          "text": "5. Run `uv run --locked python -m pytest -q`.",
          "label": "Write README.md: 5. Run `uv run --locked python -m pytest -q`."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 8,
          "text": "## Expected behavior",
          "label": "Write README.md: ## Expected behavior"
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 9,
          "text": "A ready environment prints Python 3.12, an isolated environment and Ready: True; the test suite checks four decisions.",
          "label": "Write README.md: A ready environment prints Python 3.12, an isolated environment and Ready: True; the test suite checks four decisions."
        },
        {
          "kind": "add",
          "file": "python-readiness/README.md",
          "at": 10,
          "text": "Keep .venv and real environment files local. Review staged files before publishing.",
          "label": "Write README.md: Keep .venv and real environment files local. Review staged files before publishing."
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Review the new documentation file",
          "output": "?? README.md"
        },
        {
          "kind": "terminal",
          "command": "git add -- README.md; git diff --cached --stat",
          "label": "Stage and review the documentation change",
          "output": "README.md | 11 +++++++++++\n1 file changed, 11 insertions (+)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Document reproducible readiness checks\"",
          "label": "Commit the guide on the documentation branch",
          "output": "[docs/run-guide 3c74a1d] Document reproducible readiness checks (authoring lab)"
        },
        {
          "kind": "terminal",
          "command": "git switch main",
          "label": "Return to the main branch",
          "output": "Switched to branch 'main'"
        },
        {
          "kind": "terminal",
          "command": "git diff main...docs/run-guide --stat",
          "label": "Inspect the branch change before integration",
          "output": "README.md | 11 +++++++++++\n1 file changed, 11 insertions (+)"
        },
        {
          "kind": "terminal",
          "command": "git merge --no-ff docs/run-guide -m \"Merge readiness run guide\"",
          "label": "Merge the reviewed branch into main",
          "output": "Merge made by the 'ort' strategy.\nREADME.md | 11 +++++++++++"
        },
        {
          "kind": "terminal",
          "command": "git log --oneline --graph --all -3",
          "label": "Inspect the three-commit history",
          "output": "*   00193e5 Merge readiness run guide\n|\\  \n| * 3c74a1d Document reproducible readiness checks\n|/  \n* 4f3cc60 Set up reproducible Python readiness lab"
        },
        {
          "kind": "terminal",
          "command": "git init --bare --initial-branch=main ../readiness-remote.git",
          "label": "Create a disposable local remote",
          "output": "Initialized empty Git repository in readiness-remote.git/"
        },
        {
          "kind": "terminal",
          "command": "git remote add origin ../readiness-remote.git",
          "label": "Associate the lab with the local remote",
          "output": "(Illustrative: no output.)"
        },
        {
          "kind": "terminal",
          "command": "git remote -v",
          "label": "Verify the remote destination",
          "output": "origin  ../readiness-remote.git (fetch)\norigin  ../readiness-remote.git (push)"
        },
        {
          "kind": "terminal",
          "command": "git push -u origin main",
          "label": "Push the integrated main branch locally",
          "output": "To ../readiness-remote.git\n * [new branch] main -> main\nbranch 'main' set up to track 'origin/main'."
        },
        {
          "kind": "terminal",
          "command": "git fetch origin; git status -sb",
          "label": "Fetch and inspect upstream tracking",
          "output": "## main...origin/main"
        },
        {
          "kind": "terminal",
          "command": "git ls-remote --heads origin",
          "label": "Confirm the branch exists at the destination",
          "output": "00193e5…    refs/heads/main (illustrative abbreviated hash)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; git clone .\\readiness-remote.git readiness-clone",
          "label": "Clone into a new sibling directory",
          "output": "Cloning into 'readiness-clone'...\ndone."
        },
        {
          "kind": "terminal",
          "command": "Set-Location .\\readiness-clone; git ls-files",
          "label": "Inspect the committed files in the clone",
          "output": ".gitignore\n.python-version\nREADME.md\nmain.py\npyproject.toml\ntests/test_main.py\nuv.lock"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Recreate the dependency environment in the clone",
          "output": "(Observed in authoring clone: locked synchronization succeeded.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Run the checker inside the clean clone",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed in authoring clone)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Repeat the four tests in the clean clone",
          "output": ".... [100%]\n4 passed (observed in authoring clone)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..\\python-readiness; git status -sb",
          "label": "Return to the original lab and inspect status",
          "output": "## main...origin/main"
        },
        {
          "kind": "terminal",
          "command": "gh auth status --hostname github.com",
          "label": "Inspect GitHub authentication status",
          "output": "(Illustrative: signed in, or no authenticated account.)"
        },
        {
          "kind": "terminal",
          "command": "gh auth login --hostname github.com --git-protocol https --web",
          "label": "Authenticate in a browser only if needed",
          "output": "(Illustrative, optional learner action: complete browser authorization yourself; no account accessed by the replay.)"
        },
        {
          "kind": "terminal",
          "command": "gh auth setup-git; gh auth status --hostname github.com",
          "label": "Configure Git credential integration and recheck",
          "output": "(Illustrative, optional after successful login; confirm the intended account.)"
        },
        {
          "kind": "terminal",
          "command": "git log -p --all; git ls-files",
          "label": "Review complete committed history and paths before publishing",
          "output": "(Illustrative: three commits and seven expected files.)"
        },
        {
          "kind": "terminal",
          "command": "gh repo create python-readiness --private --source . --remote github --push",
          "label": "Optional: publish the verified lab privately",
          "output": "(Illustrative, conditional: creates a new private GitHub repository and pushes main; not executed during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "git remote -v; gh repo view OWNER/python-readiness --web",
          "label": "Optional: inspect the remote and repository in GitHub",
          "output": "(Illustrative: local origin and GitHub remote only if the preceding publication succeeded; website opens for the selected repository.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb",
          "label": "Close the source-control milestone",
          "output": "(Observed locally: clean main tracking origin/main; optional GitHub publishing not performed.)"
        }
      ]
    },
    {
      "id": 4,
      "title": "Development Workspace",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Confirm we are in the original readiness lab",
          "output": "(Illustrative: python-readiness; clean main tracking origin/main.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command code -ErrorAction SilentlyContinue",
          "label": "Discover the VS Code launcher",
          "output": "(Illustrative: code.cmd when installed; no output if absent.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Microsoft.VisualStudioCode",
          "label": "Install VS Code only if missing",
          "output": "(Illustrative conditional installation; not performed in authoring environment.)"
        },
        {
          "kind": "terminal",
          "command": "code --version",
          "label": "Confirm the editor launcher is available",
          "output": "(Illustrative: version, commit and architecture.)"
        },
        {
          "kind": "terminal",
          "command": "code .",
          "label": "Open the current project folder",
          "output": "(Illustrative: VS Code opens python-readiness.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Explorer → inspect project tree",
          "label": "Recognize the existing files",
          "output": "Illustrative editor interaction: main.py, pyproject.toml, uv.lock, tests/, README.md and .venv/ visible depending on settings."
        },
        {
          "kind": "terminal",
          "command": "code --list-extensions",
          "label": "Inspect the installed extension IDs",
          "output": "(Illustrative: installed extension IDs, if any.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-python.python",
          "label": "Install Python language and test integration if missing",
          "output": "(Illustrative: Microsoft Python extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-python.debugpy",
          "label": "Install the Python Debugger extension if missing",
          "output": "(Illustrative: Python Debugger extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --install-extension ms-toolsai.jupyter",
          "label": "Install Jupyter notebook support if missing",
          "output": "(Illustrative: Microsoft Jupyter extension installed or already present.)"
        },
        {
          "kind": "terminal",
          "command": "code --list-extensions | Select-String 'ms-python.python|ms-python.debugpy|ms-toolsai.jupyter'",
          "label": "Verify the three required extension IDs",
          "output": "(Illustrative: the three extension IDs are listed.)"
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .vscode)) { New-Item -ItemType Directory -Path .vscode }",
          "label": "Create a workspace configuration directory",
          "output": "(Illustrative: .vscode directory created.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/extensions.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/extensions.json')) { New-Item -ItemType File -Path '.vscode/extensions.json' }",
          "label": "Create extensions.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 0,
          "text": "{",
          "label": "Write extensions.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 1,
          "text": "  \"recommendations\": [",
          "label": "Write extensions.json:   \"recommendations\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 2,
          "text": "    \"ms-python.python\",",
          "label": "Write extensions.json:     \"ms-python.python\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 3,
          "text": "    \"ms-python.debugpy\",",
          "label": "Write extensions.json:     \"ms-python.debugpy\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 4,
          "text": "    \"ms-toolsai.jupyter\"",
          "label": "Write extensions.json:     \"ms-toolsai.jupyter\""
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 5,
          "text": "  ]",
          "label": "Write extensions.json:   ]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/extensions.json",
          "at": 6,
          "text": "}",
          "label": "Write extensions.json: }"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked",
          "label": "Reconfirm the existing locked Python environment",
          "output": "(Observed in authoring environment: sync succeeded.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import sys; print(sys.executable); print(sys.version_info[:2]); print(sys.prefix != sys.base_prefix)\"",
          "label": "Identify the exact interpreter to select",
          "output": "(Illustrative Windows path: python-readiness\\.venv\\Scripts\\python.exe; observed Python (3, 12) and True.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Ctrl+Shift+P → Python: Select Interpreter → select the project .venv",
          "label": "Select the uv-managed interpreter",
          "output": "Illustrative editor interaction: Python 3.12 (.venv) selected; choose Enter interpreter path if needed."
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/settings.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/settings.json')) { New-Item -ItemType File -Path '.vscode/settings.json' }",
          "label": "Create settings.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 0,
          "text": "{",
          "label": "Write settings.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 1,
          "text": "  \"python.defaultInterpreterPath\": \"${workspaceFolder}/.venv\",",
          "label": "Write settings.json:   \"python.defaultInterpreterPath\": \"${workspaceFolder}/.venv\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 2,
          "text": "  \"python.testing.pytestEnabled\": true,",
          "label": "Write settings.json:   \"python.testing.pytestEnabled\": true,"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 3,
          "text": "  \"python.testing.unittestEnabled\": false,",
          "label": "Write settings.json:   \"python.testing.unittestEnabled\": false,"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 4,
          "text": "  \"python.testing.pytestArgs\": [\"tests\"]",
          "label": "Write settings.json:   \"python.testing.pytestArgs\": [\"tests\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/settings.json",
          "at": 5,
          "text": "}",
          "label": "Write settings.json: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Terminal → New Terminal",
          "label": "Open a terminal inside the project",
          "output": "Illustrative editor interaction: A new integrated PowerShell terminal starts in the project root."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python main.py",
          "label": "Execute the readiness lab in the integrated terminal",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed in authoring shell, editor action illustrative)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest --collect-only -q",
          "label": "Check test discovery independently of the editor",
          "output": "(Observed: 4 test cases collected.)"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Testing → Refresh Tests",
          "label": "Discover the same pytest cases visually",
          "output": "Illustrative editor interaction: test_main.py → four parameterized tests (illustrative)."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Testing → Run All Tests",
          "label": "Run the existing tests through the editor",
          "output": "Illustrative editor interaction: Expected four passed; visual execution not verified here."
        },
        {
          "kind": "create",
          "file": "python-readiness/.vscode/launch.json",
          "language": "json",
          "command": "if (-not (Test-Path '.vscode/launch.json')) { New-Item -ItemType File -Path '.vscode/launch.json' }",
          "label": "Create launch.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 0,
          "text": "{",
          "label": "Write launch.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 1,
          "text": "  \"version\": \"0.2.0\",",
          "label": "Write launch.json:   \"version\": \"0.2.0\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 2,
          "text": "  \"configurations\": [",
          "label": "Write launch.json:   \"configurations\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 3,
          "text": "    {",
          "label": "Write launch.json:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 4,
          "text": "      \"name\": \"Python: Readiness check\",",
          "label": "Write launch.json:       \"name\": \"Python: Readiness check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 5,
          "text": "      \"type\": \"debugpy\",",
          "label": "Write launch.json:       \"type\": \"debugpy\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 6,
          "text": "      \"request\": \"launch\",",
          "label": "Write launch.json:       \"request\": \"launch\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 7,
          "text": "      \"program\": \"${workspaceFolder}/main.py\",",
          "label": "Write launch.json:       \"program\": \"${workspaceFolder}/main.py\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 8,
          "text": "      \"cwd\": \"${workspaceFolder}\",",
          "label": "Write launch.json:       \"cwd\": \"${workspaceFolder}\","
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 9,
          "text": "      \"console\": \"integratedTerminal\"",
          "label": "Write launch.json:       \"console\": \"integratedTerminal\""
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 10,
          "text": "    }",
          "label": "Write launch.json:     }"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 11,
          "text": "  ]",
          "label": "Write launch.json:   ]"
        },
        {
          "kind": "add",
          "file": "python-readiness/.vscode/launch.json",
          "at": 12,
          "text": "}",
          "label": "Write launch.json: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Open main.py → click left gutter beside ready = is_ready(version, isolated)",
          "label": "Set a breakpoint before the readiness decision",
          "output": "Illustrative editor interaction: A breakpoint appears on line 13 of the existing file."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Run and Debug → Python: Readiness check → F5",
          "label": "Start debugging the readiness checker",
          "output": "Illustrative editor interaction: Expected: stops at ready = is_ready(version, isolated)."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Variables panel → inspect version and isolated",
          "label": "Inspect the inputs to the decision",
          "output": "Illustrative editor interaction: Expected version = (3, 12), isolated = True."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] F11 → step into is_ready; F10 → step over the return",
          "label": "Trace the function's boolean expression",
          "output": "Illustrative editor interaction: Expected: function receives (3, 12) and True; result True."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Shift+F11 if still inside is_ready → F5 to continue; remove breakpoint",
          "label": "Finish the debugging session",
          "output": "Illustrative editor interaction: Expected terminal: Ready: True; process exits successfully."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev ipykernel",
          "label": "Attempt to add the notebook kernel as a locked development dependency",
          "output": "Observed in authoring environment: Failed to fetch https://pypi.org/simple/ipykernel/ (operation timed out)."
        },
        {
          "kind": "terminal",
          "command": "git status --short; git diff -- pyproject.toml uv.lock",
          "label": "Check whether the failed dependency operation changed tracked metadata",
          "output": "(Observed after failed operation completed: no changes to pyproject.toml or uv.lock.)"
        },
        {
          "kind": "terminal",
          "command": "uv lock --check; uv sync --locked",
          "label": "Verify the prior lock and recover the stable environment",
          "output": "Observed: original lock remains valid; sync succeeded."
        },
        {
          "kind": "create",
          "file": "python-readiness/readiness.ipynb",
          "language": "json",
          "command": "if (-not (Test-Path 'readiness.ipynb')) { New-Item -ItemType File -Path 'readiness.ipynb' }",
          "label": "Create readiness.ipynb",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 0,
          "text": "{",
          "label": "Write readiness.ipynb: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 1,
          "text": "  \"cells\": [",
          "label": "Write readiness.ipynb:   \"cells\": ["
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 2,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 3,
          "text": "      \"cell_type\": \"markdown\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"markdown\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 4,
          "text": "      \"id\": \"readiness-intro\",",
          "label": "Write readiness.ipynb:       \"id\": \"readiness-intro\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 5,
          "text": "      \"metadata\": {},",
          "label": "Write readiness.ipynb:       \"metadata\": {},"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 6,
          "text": "      \"source\": [\"# Readiness experiment\\n\", \"Select the project Python 3.12 kernel, then run the cells in order.\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"# Readiness experiment\\n\", \"Select the project Python 3.12 kernel, then run the cells in order.\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 7,
          "text": "    },",
          "label": "Write readiness.ipynb:     },"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 8,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 9,
          "text": "      \"cell_type\": \"code\", \"id\": \"runtime-check\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"code\", \"id\": \"runtime-check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 10,
          "text": "      \"execution_count\": null, \"metadata\": {}, \"outputs\": [],",
          "label": "Write readiness.ipynb:       \"execution_count\": null, \"metadata\": {}, \"outputs\": [],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 11,
          "text": "      \"source\": [\"import sys\\n\", \"from main import is_ready\\n\", \"version = sys.version_info[:2]\\n\", \"isolated = sys.prefix != sys.base_prefix\\n\", \"print(version, isolated)\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"import sys\\n\", \"from main import is_ready\\n\", \"version = sys.version_info[:2]\\n\", \"isolated = sys.prefix != sys.base_prefix\\n\", \"print(version, isolated)\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 12,
          "text": "    },",
          "label": "Write readiness.ipynb:     },"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 13,
          "text": "    {",
          "label": "Write readiness.ipynb:     {"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 14,
          "text": "      \"cell_type\": \"code\", \"id\": \"decision-check\",",
          "label": "Write readiness.ipynb:       \"cell_type\": \"code\", \"id\": \"decision-check\","
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 15,
          "text": "      \"execution_count\": null, \"metadata\": {}, \"outputs\": [],",
          "label": "Write readiness.ipynb:       \"execution_count\": null, \"metadata\": {}, \"outputs\": [],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 16,
          "text": "      \"source\": [\"ready = is_ready(version, isolated)\\n\", \"print(f\\\"Ready: {ready}\\\")\\n\", \"assert ready, \\\"Select the isolated Python 3.12 kernel\\\"\"]",
          "label": "Write readiness.ipynb:       \"source\": [\"ready = is_ready(version, isolated)\\n\", \"print(f\\\"Ready: {ready}\\\")\\n\", \"assert ready, \\\"Select the isolated Python 3.12 kernel\\\"\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 17,
          "text": "    }",
          "label": "Write readiness.ipynb:     }"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 18,
          "text": "  ],",
          "label": "Write readiness.ipynb:   ],"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 19,
          "text": "  \"metadata\": {\"kernelspec\": {\"display_name\": \"Python 3\", \"language\": \"python\", \"name\": \"python3\"}, \"language_info\": {\"name\": \"python\"}},",
          "label": "Write readiness.ipynb:   \"metadata\": {\"kernelspec\": {\"display_name\": \"Python 3\", \"language\": \"python\", \"name\": \"python3\"}, \"language_info\": {\"name\": \"python\"}},"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 20,
          "text": "  \"nbformat\": 4, \"nbformat_minor\": 5",
          "label": "Write readiness.ipynb:   \"nbformat\": 4, \"nbformat_minor\": 5"
        },
        {
          "kind": "add",
          "file": "python-readiness/readiness.ipynb",
          "at": 21,
          "text": "}",
          "label": "Write readiness.ipynb: }"
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] Open readiness.ipynb → Select Kernel → Python Environments → project .venv",
          "label": "Inspect the notebook and select a kernel when available",
          "output": "Illustrative editor interaction: Expected notebook renders three cells; execution requires IPyKernel."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev ipykernel",
          "label": "Retry kernel setup only on a connected learner workstation",
          "output": "Conditional learner action: successful resolution should update pyproject.toml and uv.lock; not executed successfully here."
        },
        {
          "kind": "terminal",
          "command": "[VS Code UI] After a successful kernel install: Select Kernel → .venv → Restart Kernel → Run All",
          "label": "Run the experiment from a clean kernel",
          "output": "Illustrative editor interaction: Expected (3, 12) True; Ready: True. Conditional; not kernel-verified in authoring."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import json; from pathlib import Path; ns = {}; cells = json.loads(Path('readiness.ipynb').read_text(encoding='utf-8'))['cells']; [exec(''.join(c['source']), ns) for c in cells if c['cell_type'] == 'code']\"",
          "label": "Validate the authored notebook's code cells using plain Python",
          "output": "(Observed without Jupyter: (3, 12) True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Re-run all four regression tests",
          "output": ".... [100%]\n4 passed (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the new files before staging",
          "output": "?? .vscode/extensions.json\n?? .vscode/launch.json\n?? .vscode/settings.json\n?? readiness.ipynb"
        },
        {
          "kind": "terminal",
          "command": "git add -- .vscode/extensions.json .vscode/settings.json .vscode/launch.json readiness.ipynb",
          "label": "Stage the four portable workspace artifacts",
          "output": "(Observed in authoring lab: staged four files.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Inspect the complete staged configuration and notebook",
          "output": "(Illustrative: four paths and their JSON diffs; no notebook output or secrets.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Configure Python development workspace\"",
          "label": "Record the portable editor milestone",
          "output": "(Observed in authoring lab: commit created, four new source files.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the milestone and hand off to Docker",
          "output": "(Observed in authoring lab: clean working tree; workspace configuration commit.)"
        }
      ]
    },
    {
      "id": 5,
      "title": "Container Infrastructure",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Return to the existing readiness lab",
          "output": "(Illustrative: python-readiness; clean main with the workspace commit.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker -ErrorAction SilentlyContinue",
          "label": "Check whether the Docker client is installed",
          "output": "No Docker CLI found in the authoring environment; Windows output is illustrative."
        },
        {
          "kind": "terminal",
          "command": "Get-CimInstance Win32_Processor | Select-Object Name,VirtualizationFirmwareEnabled,SecondLevelAddressTranslationExtensions",
          "label": "Review hardware virtualization support",
          "output": "(Illustrative: inspect the actual processor capability and firmware settings.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --status; wsl --version",
          "label": "Inspect the Windows Subsystem for Linux",
          "output": "(Illustrative: WSL state and version when installed.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --list --verbose",
          "label": "Check installed distributions and WSL versions",
          "output": "(Illustrative: any installed distributions and their WSL versions.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --install --no-distribution",
          "label": "Conditionally enable missing WSL prerequisites",
          "output": "(Illustrative, learner-only: run in an elevated terminal if needed; restart when prompted.)"
        },
        {
          "kind": "terminal",
          "command": "wsl --update",
          "label": "Conditionally update an outdated WSL installation",
          "output": "(Illustrative: run only when needed according to Docker requirements.)"
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Docker.DockerDesktop",
          "label": "Conditionally install Docker Desktop",
          "output": "(Illustrative: run only if absent, after reviewing Docker Desktop requirements and licensing terms.)"
        },
        {
          "kind": "terminal",
          "command": "[Docker Desktop UI] Start Docker Desktop; choose supported Linux/WSL 2 backend",
          "label": "Start the Docker engine",
          "output": "(Illustrative editor-style UI guidance: wait for the engine to report ready.)"
        },
        {
          "kind": "terminal",
          "command": "docker --version",
          "label": "Check the client executable",
          "output": "Authoring environment: Docker executable unavailable; on a configured workstation, expect client version information."
        },
        {
          "kind": "terminal",
          "command": "docker context ls; docker context show",
          "label": "Inspect the selected Docker context",
          "output": "(Illustrative: review the current context and its endpoint.)"
        },
        {
          "kind": "terminal",
          "command": "docker version",
          "label": "Check client and server connectivity",
          "output": "(Illustrative: both Client and Server sections when the local engine is ready.)"
        },
        {
          "kind": "terminal",
          "command": "docker info --format \"{{.OSType}}/{{.Architecture}}\"",
          "label": "Confirm Linux container mode and architecture",
          "output": "(Illustrative: linux/x86_64 or linux/aarch64, depending on the engine.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose version",
          "label": "Verify the Compose plugin",
          "output": "(Illustrative: Docker Compose version.)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm hello-world",
          "label": "Run the official smoke container",
          "output": "(Illustrative expected behavior: image downloaded if missing, container prints the welcome message and exits successfully.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Docker smoke test did not pass\" }",
          "label": "Gate container work on the smoke test",
          "output": "(Illustrative: proceed only following successful hello-world execution.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect the repository before adding container files",
          "output": "(Illustrative: no pending source changes.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.dockerignore",
          "language": "text",
          "command": "if (-not (Test-Path '.dockerignore')) { New-Item -ItemType File -Path '.dockerignore' }",
          "label": "Create .dockerignore",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 0,
          "text": "**",
          "label": "Write .dockerignore: **"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 1,
          "text": "!Dockerfile",
          "label": "Write .dockerignore: !Dockerfile"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 2,
          "text": "!.dockerignore",
          "label": "Write .dockerignore: !.dockerignore"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 3,
          "text": "!pyproject.toml",
          "label": "Write .dockerignore: !pyproject.toml"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 4,
          "text": "!uv.lock",
          "label": "Write .dockerignore: !uv.lock"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 5,
          "text": "!.python-version",
          "label": "Write .dockerignore: !.python-version"
        },
        {
          "kind": "add",
          "file": "python-readiness/.dockerignore",
          "at": 6,
          "text": "!main.py",
          "label": "Write .dockerignore: !main.py"
        },
        {
          "kind": "create",
          "file": "python-readiness/Dockerfile",
          "language": "dockerfile",
          "command": "if (-not (Test-Path 'Dockerfile')) { New-Item -ItemType File -Path 'Dockerfile' }",
          "label": "Create Dockerfile",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 0,
          "text": "FROM python:3.12-slim",
          "label": "Write Dockerfile: FROM python:3.12-slim"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 1,
          "text": "COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/",
          "label": "Write Dockerfile: COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 2,
          "text": "WORKDIR /app",
          "label": "Write Dockerfile: WORKDIR /app"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 3,
          "text": "ENV UV_PYTHON_DOWNLOADS=never",
          "label": "Write Dockerfile: ENV UV_PYTHON_DOWNLOADS=never"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 4,
          "text": "ENV UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1",
          "label": "Write Dockerfile: ENV UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 5,
          "text": "COPY pyproject.toml uv.lock .python-version ./",
          "label": "Write Dockerfile: COPY pyproject.toml uv.lock .python-version ./"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 6,
          "text": "RUN uv sync --locked --no-dev --no-cache",
          "label": "Write Dockerfile: RUN uv sync --locked --no-dev --no-cache"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 7,
          "text": "COPY main.py ./",
          "label": "Write Dockerfile: COPY main.py ./"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 8,
          "text": "RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser",
          "label": "Write Dockerfile: RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 9,
          "text": "USER 10001:10001",
          "label": "Write Dockerfile: USER 10001:10001"
        },
        {
          "kind": "add",
          "file": "python-readiness/Dockerfile",
          "at": 10,
          "text": "CMD [\"/app/.venv/bin/python\", \"main.py\"]",
          "label": "Write Dockerfile: CMD [\"/app/.venv/bin/python\", \"main.py\"]"
        },
        {
          "kind": "terminal",
          "command": "docker build --tag gradstudio-readiness:day0 .",
          "label": "Build and tag the lab image on a configured workstation",
          "output": "(Conditional illustrative operation: layers build; tag gradstudio-readiness:day0 created. Not executed in authoring.)"
        },
        {
          "kind": "terminal",
          "command": "docker image inspect gradstudio-readiness:day0 --format \"{{.Config.User}} {{json .Config.Cmd}}\"",
          "label": "Inspect the image's runtime contract",
          "output": "(Expected after successful build: 10001:10001 and [\"/app/.venv/bin/python\",\"main.py\"].)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm --network none --read-only gradstudio-readiness:day0",
          "label": "Run the readiness check in the isolated runtime",
          "output": "(Expected only after successful build: Python 3.12; Virtual environment: True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Container readiness check did not pass\" }",
          "label": "Check the actual container exit result",
          "output": "(Conditional: run immediately after the preceding Docker command.)"
        },
        {
          "kind": "terminal",
          "command": "docker run --rm --network none --read-only --entrypoint /app/.venv/bin/python gradstudio-readiness:day0 -c \"import os, importlib.util; print(os.getuid()); print(importlib.util.find_spec('pytest') is None)\"",
          "label": "Inspect the runtime identity and development-package exclusion",
          "output": "(Expected after successful build: 10001; True. Not container-verified here.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/compose.yaml",
          "language": "yaml",
          "command": "if (-not (Test-Path 'compose.yaml')) { New-Item -ItemType File -Path 'compose.yaml' }",
          "label": "Create compose.yaml",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 0,
          "text": "services:",
          "label": "Write compose.yaml: services:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 1,
          "text": "  readiness:",
          "label": "Write compose.yaml:   readiness:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 2,
          "text": "    build:",
          "label": "Write compose.yaml:     build:"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 3,
          "text": "      context: .",
          "label": "Write compose.yaml:       context: ."
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 4,
          "text": "      dockerfile: Dockerfile",
          "label": "Write compose.yaml:       dockerfile: Dockerfile"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 5,
          "text": "    image: gradstudio-readiness:day0",
          "label": "Write compose.yaml:     image: gradstudio-readiness:day0"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 6,
          "text": "    network_mode: none",
          "label": "Write compose.yaml:     network_mode: none"
        },
        {
          "kind": "add",
          "file": "python-readiness/compose.yaml",
          "at": 7,
          "text": "    read_only: true",
          "label": "Write compose.yaml:     read_only: true"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness config",
          "label": "Render and validate the Compose model",
          "output": "(Expected with Compose installed: normalized configuration for the readiness service.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness build readiness",
          "label": "Build the image through Compose",
          "output": "(Conditional expected result: readiness image built or cached.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness run --rm --no-deps readiness",
          "label": "Run the one-shot readiness service",
          "output": "(Conditional expected result: Python 3.12; Virtual environment: True; Ready: True.)"
        },
        {
          "kind": "terminal",
          "command": "if ($LASTEXITCODE -ne 0) { throw \"Compose readiness service did not pass\" }",
          "label": "Gate the Compose smoke check on its exit result",
          "output": "(Conditional: run immediately after Compose run.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness ps -a",
          "label": "Inspect only this Compose project's containers",
          "output": "(Illustrative: no persistent readiness container after --rm.)"
        },
        {
          "kind": "terminal",
          "command": "docker compose -p day0-readiness down",
          "label": "Clean up only this lab's Compose resources",
          "output": "(Conditional: only after confirming no unrelated containers use this project name; no volume or image removal flags.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command docker -ErrorAction SilentlyContinue",
          "label": "Record the authoring environment's actual limitation",
          "output": "Observed: Docker CLI and local Docker daemon socket unavailable in authoring environment."
        },
        {
          "kind": "terminal",
          "command": "uv lock --check",
          "label": "Reconfirm the original lock remains valid",
          "output": "(Observed: original lock resolved successfully.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Verify the full development environment",
          "output": ".... [100%]\n4 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "if (Test-Path ../readiness-runtime-check) { throw \"Choose a new unused runtime-check folder\" } else { New-Item -ItemType Directory -Path ../readiness-runtime-check }",
          "label": "Create a fresh isolated runtime-check folder",
          "output": "(Illustrative Windows command; authoring used a fresh separate Linux scratch directory.)"
        },
        {
          "kind": "terminal",
          "command": "Copy-Item pyproject.toml,uv.lock,.python-version,main.py -Destination ../readiness-runtime-check",
          "label": "Copy exactly the four runtime inputs",
          "output": "(Observed in authoring fallback: four explicit source files copied.)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ../readiness-runtime-check; uv sync --locked --no-dev --offline",
          "label": "Create a fresh runtime-only virtual environment",
          "output": "(Observed: Python 3.12 virtual environment created; resolved seven locked packages, no development group installed.)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe main.py",
          "label": "Execute the fallback using the runtime interpreter directly",
          "output": "Python 3.12\nVirtual environment: True\nReady: True\n(observed using .venv/bin/python on Linux)"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\python.exe -c \"import importlib.util; print(importlib.util.find_spec('pytest') is None)\"",
          "label": "Verify pytest is absent from runtime-only dependencies",
          "output": "True (observed using the runtime-only Linux interpreter)."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ../python-readiness; Get-Content .dockerignore; Get-Content compose.yaml",
          "label": "Review build-context and service definitions",
          "output": "(Observed: source allowlist and Compose YAML checked locally; Compose engine validation remains pending.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Inspect only the intended new files",
          "output": "?? .dockerignore\n?? Dockerfile\n?? compose.yaml"
        },
        {
          "kind": "terminal",
          "command": "git add -- .dockerignore Dockerfile compose.yaml",
          "label": "Stage the three container configuration files",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Review the proposed container configuration commit",
          "output": "(Illustrative: three intended paths and their reviewed diffs.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add portable container readiness recipe\"",
          "label": "Record the container infrastructure milestone",
          "output": "(Observed: local commit created with three new configuration files.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the repository and prepare the next phase",
          "output": "(Observed: clean working tree with the new container recipe commit.)"
        }
      ]
    },
    {
      "id": 6,
      "title": "Cloud AI Services",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume our existing Python readiness repository",
          "output": "(Illustrative: python-readiness; clean working tree with container recipe.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Open the official API platform and choose or create a dedicated development project",
          "label": "Choose a development-only OpenAI API project",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Settings → project Limits → choose a monthly budget and enable Enforce a hard limit where available",
          "label": "Configure a provider-side spending boundary before using keys",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Review usage dashboard, spend alerts, current pricing and permitted models",
          "label": "Review price and usage controls",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Project API Keys → create a dedicated restricted key if needed",
          "label": "Create a least-privilege development API key",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Open Tavily dashboard and review available plan, credits, usage and limits",
          "label": "Plan search API usage",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Provider dashboard] Tavily API keys → use or create a development key",
          "label": "Prepare a dedicated search credential",
          "output": "(Illustrative learner-only dashboard step; no account changes made.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content .gitignore; Get-Content .dockerignore",
          "label": "Review previously established secret boundaries",
          "output": "(Observed: .env and .env.* ignored by Git; .env.example re-included; Docker context has strict allowlist.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/.env.example",
          "language": "text",
          "command": "if (-not (Test-Path '.env.example')) { New-Item -ItemType File -Path '.env.example' }",
          "label": "Create .env.example",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 0,
          "text": "# Copy to .env locally. Never commit real credentials.",
          "label": "Write .env.example: # Copy to .env locally. Never commit real credentials."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 1,
          "text": "OPENAI_API_KEY=",
          "label": "Write .env.example: OPENAI_API_KEY="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 2,
          "text": "LLM_MODEL=",
          "label": "Write .env.example: LLM_MODEL="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 3,
          "text": "FAST_MODEL=",
          "label": "Write .env.example: FAST_MODEL="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 4,
          "text": "TAVILY_API_KEY=",
          "label": "Write .env.example: TAVILY_API_KEY="
        },
        {
          "kind": "terminal",
          "command": "if (-not (Test-Path .env)) { Copy-Item .env.example .env } else { Write-Output \"Existing .env preserved\" }",
          "label": "Create a private local configuration only if absent",
          "output": "(Illustrative: .env created from blank template or an existing file preserved.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .env; git check-ignore -v .env.local",
          "label": "Verify that private environment files are excluded",
          "output": "(Observed in authoring: .env and .env.local match ignore rules.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Confirm the public example is visible but the private file is not",
          "output": "?? .env.example (observed for the authored example; real .env never created here except a blank template in isolated lab.)"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Open .env and fill credentials and openai:<actual model ID> values",
          "label": "Configure real values only on the learner's workstation",
          "output": "(Illustrative learner-only step; values never displayed.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/cloud_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'cloud_readiness.py')) { New-Item -ItemType File -Path 'cloud_readiness.py' }",
          "label": "Create cloud_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 0,
          "text": "import argparse",
          "label": "Write cloud_readiness.py: import argparse"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 1,
          "text": "import json",
          "label": "Write cloud_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 2,
          "text": "import os",
          "label": "Write cloud_readiness.py: import os"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 3,
          "text": "import re",
          "label": "Write cloud_readiness.py: import re"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 4,
          "text": "from urllib.error import HTTPError, URLError",
          "label": "Write cloud_readiness.py: from urllib.error import HTTPError, URLError"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 5,
          "text": "from urllib.parse import quote",
          "label": "Write cloud_readiness.py: from urllib.parse import quote"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 6,
          "text": "from urllib.request import HTTPRedirectHandler, Request, build_opener",
          "label": "Write cloud_readiness.py: from urllib.request import HTTPRedirectHandler, Request, build_opener"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 7,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 8,
          "text": "FIELDS = (\"OPENAI_API_KEY\", \"LLM_MODEL\", \"FAST_MODEL\", \"TAVILY_API_KEY\")",
          "label": "Write cloud_readiness.py: FIELDS = (\"OPENAI_API_KEY\", \"LLM_MODEL\", \"FAST_MODEL\", \"TAVILY_API_KEY\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 9,
          "text": "MODEL = re.compile(r\"openai:[A-Za-z0-9][A-Za-z0-9_.:-]*\")",
          "label": "Write cloud_readiness.py: MODEL = re.compile(r\"openai:[A-Za-z0-9][A-Za-z0-9_.:-]*\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 10,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 11,
          "text": "def invalid_fields(env):",
          "label": "Write cloud_readiness.py: def invalid_fields(env):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 12,
          "text": "    invalid = []",
          "label": "Write cloud_readiness.py:     invalid = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 13,
          "text": "    for name in FIELDS:",
          "label": "Write cloud_readiness.py:     for name in FIELDS:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 14,
          "text": "        value = env.get(name, \"\").strip()",
          "label": "Write cloud_readiness.py:         value = env.get(name, \"\").strip()"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 15,
          "text": "        if not value or any(c.isspace() for c in value):",
          "label": "Write cloud_readiness.py:         if not value or any(c.isspace() for c in value):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 16,
          "text": "            invalid.append(name)",
          "label": "Write cloud_readiness.py:             invalid.append(name)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 17,
          "text": "        elif name in (\"LLM_MODEL\", \"FAST_MODEL\") and not MODEL.fullmatch(value):",
          "label": "Write cloud_readiness.py:         elif name in (\"LLM_MODEL\", \"FAST_MODEL\") and not MODEL.fullmatch(value):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 18,
          "text": "            invalid.append(name)",
          "label": "Write cloud_readiness.py:             invalid.append(name)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 19,
          "text": "    return invalid",
          "label": "Write cloud_readiness.py:     return invalid"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 20,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 21,
          "text": "class NoRedirect(HTTPRedirectHandler):",
          "label": "Write cloud_readiness.py: class NoRedirect(HTTPRedirectHandler):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 22,
          "text": "    def redirect_request(self, req, fp, code, msg, headers, newurl):",
          "label": "Write cloud_readiness.py:     def redirect_request(self, req, fp, code, msg, headers, newurl):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 23,
          "text": "        return None",
          "label": "Write cloud_readiness.py:         return None"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 24,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 25,
          "text": "def request_status(request):",
          "label": "Write cloud_readiness.py: def request_status(request):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 26,
          "text": "    try:",
          "label": "Write cloud_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 27,
          "text": "        with build_opener(NoRedirect()).open(request, timeout=10) as response:",
          "label": "Write cloud_readiness.py:         with build_opener(NoRedirect()).open(request, timeout=10) as response:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 28,
          "text": "            return str(response.status)",
          "label": "Write cloud_readiness.py:             return str(response.status)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 29,
          "text": "    except HTTPError as exc:",
          "label": "Write cloud_readiness.py:     except HTTPError as exc:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 30,
          "text": "        return str(exc.code)",
          "label": "Write cloud_readiness.py:         return str(exc.code)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 31,
          "text": "    except (URLError, TimeoutError, OSError, ValueError):",
          "label": "Write cloud_readiness.py:     except (URLError, TimeoutError, OSError, ValueError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 32,
          "text": "        return \"transport error\"",
          "label": "Write cloud_readiness.py:         return \"transport error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 33,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 34,
          "text": "def authorized(url, key, data=None):",
          "label": "Write cloud_readiness.py: def authorized(url, key, data=None):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 35,
          "text": "    headers = {\"Authorization\": f\"Bearer {key.strip()}\"}",
          "label": "Write cloud_readiness.py:     headers = {\"Authorization\": f\"Bearer {key.strip()}\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 36,
          "text": "    body = None",
          "label": "Write cloud_readiness.py:     body = None"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 37,
          "text": "    if data is not None:",
          "label": "Write cloud_readiness.py:     if data is not None:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 38,
          "text": "        headers[\"Content-Type\"] = \"application/json\"",
          "label": "Write cloud_readiness.py:         headers[\"Content-Type\"] = \"application/json\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 39,
          "text": "        body = json.dumps(data).encode(\"utf-8\")",
          "label": "Write cloud_readiness.py:         body = json.dumps(data).encode(\"utf-8\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 40,
          "text": "    return Request(url, data=body, headers=headers)",
          "label": "Write cloud_readiness.py:     return Request(url, data=body, headers=headers)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 41,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 42,
          "text": "def live_probe(env, send=request_status):",
          "label": "Write cloud_readiness.py: def live_probe(env, send=request_status):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 43,
          "text": "    for field in (\"LLM_MODEL\", \"FAST_MODEL\"):",
          "label": "Write cloud_readiness.py:     for field in (\"LLM_MODEL\", \"FAST_MODEL\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 44,
          "text": "        model_id = quote(env[field].strip().removeprefix(\"openai:\"), safe=\"\")",
          "label": "Write cloud_readiness.py:         model_id = quote(env[field].strip().removeprefix(\"openai:\"), safe=\"\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 45,
          "text": "        url = f\"https://api.openai.com/v1/models/{model_id}\"",
          "label": "Write cloud_readiness.py:         url = f\"https://api.openai.com/v1/models/{model_id}\""
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 46,
          "text": "        status = send(authorized(url, env[\"OPENAI_API_KEY\"]))",
          "label": "Write cloud_readiness.py:         status = send(authorized(url, env[\"OPENAI_API_KEY\"]))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 47,
          "text": "        print(f\"{field}: {status}\")",
          "label": "Write cloud_readiness.py:         print(f\"{field}: {status}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 48,
          "text": "        if not status.startswith(\"2\"):",
          "label": "Write cloud_readiness.py:         if not status.startswith(\"2\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 49,
          "text": "            return 1",
          "label": "Write cloud_readiness.py:             return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 50,
          "text": "    payload = {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}",
          "label": "Write cloud_readiness.py:     payload = {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 51,
          "text": "    status = send(authorized(\"https://api.tavily.com/search\", env[\"TAVILY_API_KEY\"], payload))",
          "label": "Write cloud_readiness.py:     status = send(authorized(\"https://api.tavily.com/search\", env[\"TAVILY_API_KEY\"], payload))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 52,
          "text": "    print(f\"TAVILY_SEARCH: {status}\")",
          "label": "Write cloud_readiness.py:     print(f\"TAVILY_SEARCH: {status}\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 53,
          "text": "    return 0 if status.startswith(\"2\") else 1",
          "label": "Write cloud_readiness.py:     return 0 if status.startswith(\"2\") else 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 54,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 55,
          "text": "def main(argv=None, env=None, send=request_status):",
          "label": "Write cloud_readiness.py: def main(argv=None, env=None, send=request_status):"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 56,
          "text": "    parser = argparse.ArgumentParser(description=\"Validate cloud configuration without network by default.\")",
          "label": "Write cloud_readiness.py:     parser = argparse.ArgumentParser(description=\"Validate cloud configuration without network by default.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 57,
          "text": "    parser.add_argument(\"--live\", action=\"store_true\", help=\"Allow up to three provider requests; Tavily may consume credits.\")",
          "label": "Write cloud_readiness.py:     parser.add_argument(\"--live\", action=\"store_true\", help=\"Allow up to three provider requests; Tavily may consume credits.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 58,
          "text": "    args = parser.parse_args(argv)",
          "label": "Write cloud_readiness.py:     args = parser.parse_args(argv)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 59,
          "text": "    env = os.environ if env is None else env",
          "label": "Write cloud_readiness.py:     env = os.environ if env is None else env"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 60,
          "text": "    invalid = invalid_fields(env)",
          "label": "Write cloud_readiness.py:     invalid = invalid_fields(env)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 61,
          "text": "    if invalid:",
          "label": "Write cloud_readiness.py:     if invalid:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 62,
          "text": "        print(\"Missing or invalid fields: \" + \", \".join(invalid))",
          "label": "Write cloud_readiness.py:         print(\"Missing or invalid fields: \" + \", \".join(invalid))"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 63,
          "text": "        return 2",
          "label": "Write cloud_readiness.py:         return 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 64,
          "text": "    if not args.live:",
          "label": "Write cloud_readiness.py:     if not args.live:"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 65,
          "text": "        print(\"Configuration shape valid; no network requests made.\")",
          "label": "Write cloud_readiness.py:         print(\"Configuration shape valid; no network requests made.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 66,
          "text": "        return 0",
          "label": "Write cloud_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 67,
          "text": "    return live_probe(env, send)",
          "label": "Write cloud_readiness.py:     return live_probe(env, send)"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 68,
          "text": "",
          "label": "Write cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 69,
          "text": "if __name__ == \"__main__\":",
          "label": "Write cloud_readiness.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/cloud_readiness.py",
          "at": 70,
          "text": "    raise SystemExit(main())",
          "label": "Write cloud_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_cloud_readiness.py')) { New-Item -ItemType File -Path 'tests/test_cloud_readiness.py' }",
          "label": "Create tests/test_cloud_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write tests/test_cloud_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 1,
          "text": "from cloud_readiness import main",
          "label": "Write tests/test_cloud_readiness.py: from cloud_readiness import main"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 3,
          "text": "ENV = {\"OPENAI_API_KEY\": \"inert-test-key\", \"LLM_MODEL\": \"openai:example-strong\",",
          "label": "Write tests/test_cloud_readiness.py: ENV = {\"OPENAI_API_KEY\": \"inert-test-key\", \"LLM_MODEL\": \"openai:example-strong\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 4,
          "text": "       \"FAST_MODEL\": \"openai:example-fast\", \"TAVILY_API_KEY\": \"inert-search-key\"}",
          "label": "Write tests/test_cloud_readiness.py:        \"FAST_MODEL\": \"openai:example-fast\", \"TAVILY_API_KEY\": \"inert-search-key\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 5,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 6,
          "text": "def no_send(request):",
          "label": "Write tests/test_cloud_readiness.py: def no_send(request):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 7,
          "text": "    raise AssertionError(\"network transport must not be called\")",
          "label": "Write tests/test_cloud_readiness.py:     raise AssertionError(\"network transport must not be called\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 8,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 9,
          "text": "def test_missing_fields_block_live(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_missing_fields_block_live(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 10,
          "text": "    assert main([\"--live\"], {}, no_send) == 2",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], {}, no_send) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 11,
          "text": "    assert \"OPENAI_API_KEY\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"OPENAI_API_KEY\" in capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 12,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 13,
          "text": "def test_wrong_provider_blocks_live(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_wrong_provider_blocks_live(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 14,
          "text": "    env = ENV | {\"LLM_MODEL\": \"unsupported:example\"}",
          "label": "Write tests/test_cloud_readiness.py:     env = ENV | {\"LLM_MODEL\": \"unsupported:example\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 15,
          "text": "    assert main([\"--live\"], env, no_send) == 2",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], env, no_send) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 16,
          "text": "    assert \"LLM_MODEL\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"LLM_MODEL\" in capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 17,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 18,
          "text": "def test_offline_default_hides_values(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_offline_default_hides_values(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 19,
          "text": "    assert main([], ENV, no_send) == 0",
          "label": "Write tests/test_cloud_readiness.py:     assert main([], ENV, no_send) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 20,
          "text": "    out = capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     out = capsys.readouterr().out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 21,
          "text": "    assert \"no network requests\" in out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"no network requests\" in out"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 22,
          "text": "    assert all(value not in out for value in ENV.values())",
          "label": "Write tests/test_cloud_readiness.py:     assert all(value not in out for value in ENV.values())"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 23,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 24,
          "text": "def test_live_requests_are_bounded_and_separated(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_live_requests_are_bounded_and_separated(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 25,
          "text": "    requests = []",
          "label": "Write tests/test_cloud_readiness.py:     requests = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 26,
          "text": "    def fake_send(request): requests.append(request); return \"200\"",
          "label": "Write tests/test_cloud_readiness.py:     def fake_send(request): requests.append(request); return \"200\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 27,
          "text": "    assert main([\"--live\"], ENV, fake_send) == 0",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], ENV, fake_send) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 28,
          "text": "    assert [r.get_method() for r in requests] == [\"GET\", \"GET\", \"POST\"]",
          "label": "Write tests/test_cloud_readiness.py:     assert [r.get_method() for r in requests] == [\"GET\", \"GET\", \"POST\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 29,
          "text": "    assert [r.full_url for r in requests] == [\"https://api.openai.com/v1/models/example-strong\",",
          "label": "Write tests/test_cloud_readiness.py:     assert [r.full_url for r in requests] == [\"https://api.openai.com/v1/models/example-strong\","
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 30,
          "text": "                                              \"https://api.openai.com/v1/models/example-fast\", \"https://api.tavily.com/search\"]",
          "label": "Write tests/test_cloud_readiness.py:                                               \"https://api.openai.com/v1/models/example-fast\", \"https://api.tavily.com/search\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 31,
          "text": "    assert all(r.get_header(\"Authorization\") == \"Bearer inert-test-key\" for r in requests[:2])",
          "label": "Write tests/test_cloud_readiness.py:     assert all(r.get_header(\"Authorization\") == \"Bearer inert-test-key\" for r in requests[:2])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 32,
          "text": "    assert requests[2].get_header(\"Authorization\") == \"Bearer inert-search-key\"",
          "label": "Write tests/test_cloud_readiness.py:     assert requests[2].get_header(\"Authorization\") == \"Bearer inert-search-key\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 33,
          "text": "    assert json.loads(requests[2].data) == {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}",
          "label": "Write tests/test_cloud_readiness.py:     assert json.loads(requests[2].data) == {\"query\": \"Python documentation\", \"search_depth\": \"basic\", \"max_results\": 1, \"auto_parameters\": False}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "text": "    assert all(value not in capsys.readouterr().out for value in ENV.values())",
          "label": "Write tests/test_cloud_readiness.py:     assert all(value not in capsys.readouterr().out for value in ENV.values())"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 35,
          "text": "",
          "label": "Write tests/test_cloud_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 36,
          "text": "def test_live_failure_stops_without_retries(capsys):",
          "label": "Write tests/test_cloud_readiness.py: def test_live_failure_stops_without_retries(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 37,
          "text": "    requests = []",
          "label": "Write tests/test_cloud_readiness.py:     requests = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 38,
          "text": "    def fake_send(request): requests.append(request); return \"429\"",
          "label": "Write tests/test_cloud_readiness.py:     def fake_send(request): requests.append(request); return \"429\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 39,
          "text": "    assert main([\"--live\"], ENV, fake_send) == 1",
          "label": "Write tests/test_cloud_readiness.py:     assert main([\"--live\"], ENV, fake_send) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 40,
          "text": "    assert len(requests) == 1",
          "label": "Write tests/test_cloud_readiness.py:     assert len(requests) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 41,
          "text": "    assert \"LLM_MODEL: 429\" in capsys.readouterr().out",
          "label": "Write tests/test_cloud_readiness.py:     assert \"LLM_MODEL: 429\" in capsys.readouterr().out"
        },
        {
          "kind": "strike",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "label": "Flag repeated read of captured stdout"
        },
        {
          "kind": "remove",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "label": "Retire the weak repeated-capture assertion"
        },
        {
          "kind": "insert",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 34,
          "text": "    out = capsys.readouterr().out",
          "label": "Capture stdout once"
        },
        {
          "kind": "insert",
          "file": "python-readiness/tests/test_cloud_readiness.py",
          "at": 35,
          "text": "    assert all(value not in out for value in ENV.values())",
          "label": "Check every fixture value against the complete output"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env.example python cloud_readiness.py",
          "label": "Demonstrate local validation with the blank public template",
          "output": "Missing or invalid fields: OPENAI_API_KEY, LLM_MODEL, FAST_MODEL, TAVILY_API_KEY (exit 2; authoring used a sanitized environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the original and new offline test suite",
          "output": "......... [100%]\n9 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python cloud_readiness.py",
          "label": "Validate your local configuration before any live call",
          "output": "(Conditional learner result: configuration shape valid; no network requests made.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python cloud_readiness.py --live",
          "label": "Optional: explicitly authorize the bounded provider smoke check",
          "output": "(Not executed in authoring. Expected on successful live access: LLM_MODEL: 200; FAST_MODEL: 200; TAVILY_SEARCH: 200. May consume search credits.)"
        },
        {
          "kind": "terminal",
          "command": "[Review status] 401/403 → credentials/permission; 404 → model or endpoint; 429 → rate, quota or spend settings",
          "label": "Understand failures without automatic retries",
          "output": "(Illustrative diagnostic guidance; no requests made.)"
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "List changes intended for version control",
          "output": "?? .env.example\n?? cloud_readiness.py\n?? tests/test_cloud_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- .env.example cloud_readiness.py tests/test_cloud_readiness.py",
          "label": "Stage only the reviewed public files",
          "output": "(Observed in authoring lab: three files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached",
          "label": "Inspect the staged content before committing",
          "output": "(Illustrative: three reviewed paths; template has empty values, tests use inert strings.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add opt-in cloud readiness and offline tests\"",
          "label": "Commit the cloud service configuration foundation",
          "output": "(Observed in authoring lab: a local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the clean working tree and hand off",
          "output": "(Observed: clean working tree with cloud readiness commit.)"
        }
      ]
    },
    {
      "id": 7,
      "title": "Observability & Local AI",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume the existing cloud-ready lab",
          "output": "(Illustrative: python-readiness; clean main with cloud readiness commit.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Open LangSmith → review workspace, tracing usage, retention and privacy settings",
          "label": "Choose LangSmith for hosted tracing",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Create one development agent/environment and a restricted API key",
          "label": "Prepare the hosted trace destination",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 5,
          "text": "# Optional tracing: enable only after reviewing data and usage.",
          "label": "Extend .env.example: # Optional tracing: enable only after reviewing data and usage."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 6,
          "text": "LANGSMITH_TRACING=false",
          "label": "Extend .env.example: LANGSMITH_TRACING=false"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 7,
          "text": "LANGSMITH_API_KEY=",
          "label": "Extend .env.example: LANGSMITH_API_KEY="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 8,
          "text": "LANGSMITH_AGENT_ID=",
          "label": "Extend .env.example: LANGSMITH_AGENT_ID="
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 9,
          "text": "LANGSMITH_AGENT_ENVIRONMENT=local",
          "label": "Extend .env.example: LANGSMITH_AGENT_ENVIRONMENT=local"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 10,
          "text": "LANGSMITH_HIDE_INPUTS=true",
          "label": "Extend .env.example: LANGSMITH_HIDE_INPUTS=true"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 11,
          "text": "LANGSMITH_HIDE_OUTPUTS=true",
          "label": "Extend .env.example: LANGSMITH_HIDE_OUTPUTS=true"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 12,
          "text": "# Ollama is reached only through the local loopback interface.",
          "label": "Extend .env.example: # Ollama is reached only through the local loopback interface."
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 13,
          "text": "OLLAMA_MODEL=llama3.1:8b",
          "label": "Extend .env.example: OLLAMA_MODEL=llama3.1:8b"
        },
        {
          "kind": "add",
          "file": "python-readiness/.env.example",
          "at": 14,
          "text": "OLLAMA_EMBED_MODEL=nomic-embed-text",
          "label": "Extend .env.example: OLLAMA_EMBED_MODEL=nomic-embed-text"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Merge the new template fields into your existing ignored .env without replacing its contents",
          "label": "Preserve existing provider configuration",
          "output": "(Illustrative: add missing fields locally; never display keys.)"
        },
        {
          "kind": "terminal",
          "command": "uv add --dev langsmith --offline",
          "label": "Attempt the optional tracing SDK offline",
          "output": "Observed: langsmith was not found in the offline cache; dependency resolution failed."
        },
        {
          "kind": "terminal",
          "command": "git diff -- pyproject.toml uv.lock; uv lock --check",
          "label": "Check that the failed SDK operation preserved the lock",
          "output": "Observed: no dependency-file changes; locked dependency resolution succeeded."
        },
        {
          "kind": "terminal",
          "command": "uv add --dev \"langsmith>=0.14.9\"",
          "label": "Optional: install a compatible hosted-tracing SDK on a connected workstation",
          "output": "(Conditional learner action; review actual dependency resolution and commit metadata/lock together.)"
        },
        {
          "kind": "terminal",
          "command": "[Local editor] Set LANGSMITH_TRACING=true and fill the private key and agent ID only after review",
          "label": "Enable hosted tracing explicitly when ready",
          "output": "(Illustrative; do not print configuration values.)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python -c \"from langsmith import Client, traceable; client = Client(); traceable(name='day0-safe-smoke', client=client)(lambda: {'status': 'ok'})(); client.flush()\"",
          "label": "Optional: emit one synthetic hosted trace",
          "output": "(Conditional learner-only call; no real SDK or hosted transmission verified.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] LangSmith → selected agent/environment → inspect the synthetic trace; mask identifiers before screenshots",
          "label": "Verify the optional hosted test and plan Day 1",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command ollama -ErrorAction SilentlyContinue",
          "label": "Discover whether Ollama is already installed",
          "output": "Observed: Ollama CLI unavailable in the authoring environment."
        },
        {
          "kind": "terminal",
          "command": "Get-PSDrive -PSProvider FileSystem; Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory",
          "label": "Review disk and memory capacity before model downloads",
          "output": "(Illustrative workstation inventory; actual model sizes and memory needs vary.)"
        },
        {
          "kind": "terminal",
          "command": "[Learner UI] Install Ollama from its official Windows download page if absent; start the app",
          "label": "Install and start the local service conditionally",
          "output": "(Illustrative, learner-only; no account or workstation changes made.)"
        },
        {
          "kind": "terminal",
          "command": "ollama --version; ollama list",
          "label": "Verify the client and discover installed models",
          "output": "(Conditional illustrative: version and locally installed tags.)"
        },
        {
          "kind": "terminal",
          "command": "Test-NetConnection 127.0.0.1 -Port 11434",
          "label": "Check the local server port",
          "output": "(Illustrative: TcpTestSucceeded True when the expected local service is listening.)"
        },
        {
          "kind": "terminal",
          "command": "ollama pull llama3.1:8b",
          "label": "Conditionally download the generation model",
          "output": "(Illustrative learner-only download; size and time depend on model and machine.)"
        },
        {
          "kind": "terminal",
          "command": "ollama pull nomic-embed-text",
          "label": "Conditionally download the embedding model",
          "output": "(Illustrative learner-only download; no model weights downloaded during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "ollama list",
          "label": "Verify that both configured model tags are installed",
          "output": "(Conditional expected: llama3.1:8b and nomic-embed-text, or the alternatives selected locally.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/local_ai_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'local_ai_readiness.py')) { New-Item -ItemType File -Path 'local_ai_readiness.py' }",
          "label": "Create local_ai_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 0,
          "text": "import argparse",
          "label": "Write local_ai_readiness.py: import argparse"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 1,
          "text": "import json",
          "label": "Write local_ai_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 2,
          "text": "import math",
          "label": "Write local_ai_readiness.py: import math"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 3,
          "text": "import os",
          "label": "Write local_ai_readiness.py: import os"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 4,
          "text": "from time import perf_counter",
          "label": "Write local_ai_readiness.py: from time import perf_counter"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 5,
          "text": "from urllib.error import URLError",
          "label": "Write local_ai_readiness.py: from urllib.error import URLError"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 6,
          "text": "from urllib.request import ProxyHandler, Request, build_opener",
          "label": "Write local_ai_readiness.py: from urllib.request import ProxyHandler, Request, build_opener"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 7,
          "text": "from uuid import uuid4",
          "label": "Write local_ai_readiness.py: from uuid import uuid4"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 8,
          "text": "from cloud_readiness import NoRedirect",
          "label": "Write local_ai_readiness.py: from cloud_readiness import NoRedirect"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 9,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 10,
          "text": "def local_request(endpoint, payload):",
          "label": "Write local_ai_readiness.py: def local_request(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 11,
          "text": "    if endpoint not in (\"/api/generate\", \"/api/embed\"):",
          "label": "Write local_ai_readiness.py:     if endpoint not in (\"/api/generate\", \"/api/embed\"):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 12,
          "text": "        raise ValueError(\"unsupported local endpoint\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"unsupported local endpoint\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 13,
          "text": "    request = Request(\"http://127.0.0.1:11434\" + endpoint,",
          "label": "Write local_ai_readiness.py:     request = Request(\"http://127.0.0.1:11434\" + endpoint,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 14,
          "text": "                      data=json.dumps(payload).encode(\"utf-8\"),",
          "label": "Write local_ai_readiness.py:                       data=json.dumps(payload).encode(\"utf-8\"),"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 15,
          "text": "                      headers={\"Content-Type\": \"application/json\"})",
          "label": "Write local_ai_readiness.py:                       headers={\"Content-Type\": \"application/json\"})"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 16,
          "text": "    with build_opener(ProxyHandler({}), NoRedirect()).open(request, timeout=60) as response:",
          "label": "Write local_ai_readiness.py:     with build_opener(ProxyHandler({}), NoRedirect()).open(request, timeout=60) as response:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 17,
          "text": "        raw = response.read(1_048_577)",
          "label": "Write local_ai_readiness.py:         raw = response.read(1_048_577)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 18,
          "text": "        if len(raw) > 1_048_576:",
          "label": "Write local_ai_readiness.py:         if len(raw) > 1_048_576:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 19,
          "text": "            raise ValueError(\"local response too large\")",
          "label": "Write local_ai_readiness.py:             raise ValueError(\"local response too large\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 20,
          "text": "        return json.loads(raw)",
          "label": "Write local_ai_readiness.py:         return json.loads(raw)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 21,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 22,
          "text": "def fixture_request(endpoint, payload):",
          "label": "Write local_ai_readiness.py: def fixture_request(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 23,
          "text": "    if endpoint == \"/api/generate\":",
          "label": "Write local_ai_readiness.py:     if endpoint == \"/api/generate\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 24,
          "text": "        return {\"done\": True, \"response\": \"fixture answer\"}",
          "label": "Write local_ai_readiness.py:         return {\"done\": True, \"response\": \"fixture answer\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 25,
          "text": "    if endpoint == \"/api/embed\":",
          "label": "Write local_ai_readiness.py:     if endpoint == \"/api/embed\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 26,
          "text": "        return {\"embeddings\": [[0.1, 0.2, 0.3], [0.2, 0.1, 0.4]]}",
          "label": "Write local_ai_readiness.py:         return {\"embeddings\": [[0.1, 0.2, 0.3], [0.2, 0.1, 0.4]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 27,
          "text": "    raise ValueError(\"unsupported fixture endpoint\")",
          "label": "Write local_ai_readiness.py:     raise ValueError(\"unsupported fixture endpoint\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 28,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 29,
          "text": "def traced_step(run_id, mode, stage, action, emit):",
          "label": "Write local_ai_readiness.py: def traced_step(run_id, mode, stage, action, emit):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 30,
          "text": "    started = perf_counter()",
          "label": "Write local_ai_readiness.py:     started = perf_counter()"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 31,
          "text": "    status = \"error\"",
          "label": "Write local_ai_readiness.py:     status = \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 32,
          "text": "    try:",
          "label": "Write local_ai_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 33,
          "text": "        result = action()",
          "label": "Write local_ai_readiness.py:         result = action()"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 34,
          "text": "        status = \"ok\"",
          "label": "Write local_ai_readiness.py:         status = \"ok\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 35,
          "text": "        return result",
          "label": "Write local_ai_readiness.py:         return result"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 36,
          "text": "    finally:",
          "label": "Write local_ai_readiness.py:     finally:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 37,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"stage\": stage,",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"stage\": stage,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 38,
          "text": "                         \"status\": status, \"duration_ms\": round((perf_counter() - started) * 1000, 3)}))",
          "label": "Write local_ai_readiness.py:                          \"status\": status, \"duration_ms\": round((perf_counter() - started) * 1000, 3)}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 39,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 40,
          "text": "def validate_generation(data):",
          "label": "Write local_ai_readiness.py: def validate_generation(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 41,
          "text": "    if not isinstance(data, dict) or data.get(\"done\") is not True:",
          "label": "Write local_ai_readiness.py:     if not isinstance(data, dict) or data.get(\"done\") is not True:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 42,
          "text": "        raise ValueError(\"incomplete generation\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"incomplete generation\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 43,
          "text": "    text = data.get(\"response\")",
          "label": "Write local_ai_readiness.py:     text = data.get(\"response\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 44,
          "text": "    if not isinstance(text, str) or not text.strip():",
          "label": "Write local_ai_readiness.py:     if not isinstance(text, str) or not text.strip():"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 45,
          "text": "        raise ValueError(\"empty generation\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"empty generation\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 46,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 47,
          "text": "def embedding_dimensions(data):",
          "label": "Write local_ai_readiness.py: def embedding_dimensions(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 48,
          "text": "    vectors = data.get(\"embeddings\") if isinstance(data, dict) else None",
          "label": "Write local_ai_readiness.py:     vectors = data.get(\"embeddings\") if isinstance(data, dict) else None"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 49,
          "text": "    if not isinstance(vectors, list) or len(vectors) != 2:",
          "label": "Write local_ai_readiness.py:     if not isinstance(vectors, list) or len(vectors) != 2:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 50,
          "text": "        raise ValueError(\"unexpected embedding count\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"unexpected embedding count\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 51,
          "text": "    if not all(isinstance(v, list) and v for v in vectors):",
          "label": "Write local_ai_readiness.py:     if not all(isinstance(v, list) and v for v in vectors):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 52,
          "text": "        raise ValueError(\"empty embedding\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"empty embedding\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 53,
          "text": "    if len(vectors[0]) != len(vectors[1]):",
          "label": "Write local_ai_readiness.py:     if len(vectors[0]) != len(vectors[1]):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 54,
          "text": "        raise ValueError(\"inconsistent embedding dimensions\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"inconsistent embedding dimensions\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 55,
          "text": "    if not all(type(x) in (int, float) and math.isfinite(x) for v in vectors for x in v):",
          "label": "Write local_ai_readiness.py:     if not all(type(x) in (int, float) and math.isfinite(x) for v in vectors for x in v):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 56,
          "text": "        raise ValueError(\"nonfinite or invalid embedding\")",
          "label": "Write local_ai_readiness.py:         raise ValueError(\"nonfinite or invalid embedding\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 57,
          "text": "    return len(vectors[0])",
          "label": "Write local_ai_readiness.py:     return len(vectors[0])"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 58,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 59,
          "text": "def main(argv=None, send=None, emit=print, env=None):",
          "label": "Write local_ai_readiness.py: def main(argv=None, send=None, emit=print, env=None):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 60,
          "text": "    parser = argparse.ArgumentParser(description=\"Trace a fixture or an explicitly requested local Ollama smoke check.\")",
          "label": "Write local_ai_readiness.py:     parser = argparse.ArgumentParser(description=\"Trace a fixture or an explicitly requested local Ollama smoke check.\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 61,
          "text": "    parser.add_argument(\"--live\", action=\"store_true\")",
          "label": "Write local_ai_readiness.py:     parser.add_argument(\"--live\", action=\"store_true\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 62,
          "text": "    args = parser.parse_args(argv)",
          "label": "Write local_ai_readiness.py:     args = parser.parse_args(argv)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 63,
          "text": "    env = os.environ if env is None else env",
          "label": "Write local_ai_readiness.py:     env = os.environ if env is None else env"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 64,
          "text": "    mode = \"local\" if args.live else \"fixture\"",
          "label": "Write local_ai_readiness.py:     mode = \"local\" if args.live else \"fixture\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 65,
          "text": "    send = send if send is not None else (local_request if args.live else fixture_request)",
          "label": "Write local_ai_readiness.py:     send = send if send is not None else (local_request if args.live else fixture_request)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 66,
          "text": "    run_id = str(uuid4())",
          "label": "Write local_ai_readiness.py:     run_id = str(uuid4())"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 67,
          "text": "    generator = env.get(\"OLLAMA_MODEL\") or \"llama3.1:8b\"",
          "label": "Write local_ai_readiness.py:     generator = env.get(\"OLLAMA_MODEL\") or \"llama3.1:8b\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 68,
          "text": "    embedder = env.get(\"OLLAMA_EMBED_MODEL\") or \"nomic-embed-text\"",
          "label": "Write local_ai_readiness.py:     embedder = env.get(\"OLLAMA_EMBED_MODEL\") or \"nomic-embed-text\""
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 69,
          "text": "    try:",
          "label": "Write local_ai_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 70,
          "text": "        traced_step(run_id, mode, \"generate\", lambda: validate_generation(send(\"/api/generate\",",
          "label": "Write local_ai_readiness.py:         traced_step(run_id, mode, \"generate\", lambda: validate_generation(send(\"/api/generate\","
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 71,
          "text": "            {\"model\": generator, \"prompt\": \"Reply with a short greeting.\", \"stream\": False,",
          "label": "Write local_ai_readiness.py:             {\"model\": generator, \"prompt\": \"Reply with a short greeting.\", \"stream\": False,"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 72,
          "text": "             \"options\": {\"num_predict\": 32}})), emit)",
          "label": "Write local_ai_readiness.py:              \"options\": {\"num_predict\": 32}})), emit)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 73,
          "text": "        dimensions = traced_step(run_id, mode, \"embed\", lambda: embedding_dimensions(send(\"/api/embed\",",
          "label": "Write local_ai_readiness.py:         dimensions = traced_step(run_id, mode, \"embed\", lambda: embedding_dimensions(send(\"/api/embed\","
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 74,
          "text": "            {\"model\": embedder, \"input\": [\"Python functions\", \"Python modules\"]})), emit)",
          "label": "Write local_ai_readiness.py:             {\"model\": embedder, \"input\": [\"Python functions\", \"Python modules\"]})), emit)"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 75,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"embedding_dimensions\": dimensions}))",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"embedding_dimensions\": dimensions}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 76,
          "text": "        return 0",
          "label": "Write local_ai_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 77,
          "text": "    except (URLError, TimeoutError, OSError, ValueError, TypeError, OverflowError):",
          "label": "Write local_ai_readiness.py:     except (URLError, TimeoutError, OSError, ValueError, TypeError, OverflowError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 78,
          "text": "        emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"status\": \"failed\"}))",
          "label": "Write local_ai_readiness.py:         emit(json.dumps({\"trace_id\": run_id, \"mode\": mode, \"status\": \"failed\"}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 79,
          "text": "        return 1",
          "label": "Write local_ai_readiness.py:         return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 80,
          "text": "",
          "label": "Write local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 81,
          "text": "if __name__ == \"__main__\":",
          "label": "Write local_ai_readiness.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "python-readiness/local_ai_readiness.py",
          "at": 82,
          "text": "    raise SystemExit(main())",
          "label": "Write local_ai_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_local_ai_readiness.py')) { New-Item -ItemType File -Path 'tests/test_local_ai_readiness.py' }",
          "label": "Create tests/test_local_ai_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write tests/test_local_ai_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 1,
          "text": "from local_ai_readiness import main",
          "label": "Write tests/test_local_ai_readiness.py: from local_ai_readiness import main"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 3,
          "text": "def test_fixture_trace_is_correlated_and_redacted():",
          "label": "Write tests/test_local_ai_readiness.py: def test_fixture_trace_is_correlated_and_redacted():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 4,
          "text": "    lines = []",
          "label": "Write tests/test_local_ai_readiness.py:     lines = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 5,
          "text": "    assert main([], emit=lines.append, env={}) == 0",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([], emit=lines.append, env={}) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 6,
          "text": "    records = [json.loads(line) for line in lines]",
          "label": "Write tests/test_local_ai_readiness.py:     records = [json.loads(line) for line in lines]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 7,
          "text": "    assert [r[\"stage\"] for r in records[:2]] == [\"generate\", \"embed\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert [r[\"stage\"] for r in records[:2]] == [\"generate\", \"embed\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 8,
          "text": "    assert all(r[\"mode\"] == \"fixture\" for r in records)",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(r[\"mode\"] == \"fixture\" for r in records)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 9,
          "text": "    assert len({r[\"trace_id\"] for r in records}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert len({r[\"trace_id\"] for r in records}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 10,
          "text": "    assert all(r[\"status\"] == \"ok\" and r[\"duration_ms\"] >= 0 for r in records[:2])",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(r[\"status\"] == \"ok\" and r[\"duration_ms\"] >= 0 for r in records[:2])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 11,
          "text": "    assert records[2][\"embedding_dimensions\"] == 3",
          "label": "Write tests/test_local_ai_readiness.py:     assert records[2][\"embedding_dimensions\"] == 3"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 12,
          "text": "    assert set(records[0]) == {\"trace_id\", \"mode\", \"stage\", \"status\", \"duration_ms\"}",
          "label": "Write tests/test_local_ai_readiness.py:     assert set(records[0]) == {\"trace_id\", \"mode\", \"stage\", \"status\", \"duration_ms\"}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 13,
          "text": "    assert \"fixture answer\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"fixture answer\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 14,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 15,
          "text": "def test_live_mode_sends_bounded_requests_to_injected_transport():",
          "label": "Write tests/test_local_ai_readiness.py: def test_live_mode_sends_bounded_requests_to_injected_transport():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 16,
          "text": "    calls, lines = [], []",
          "label": "Write tests/test_local_ai_readiness.py:     calls, lines = [], []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 17,
          "text": "    def fake(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def fake(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 18,
          "text": "        calls.append((endpoint, payload))",
          "label": "Write tests/test_local_ai_readiness.py:         calls.append((endpoint, payload))"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 19,
          "text": "        return {\"done\": True, \"response\": \"inert\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0]]}",
          "label": "Write tests/test_local_ai_readiness.py:         return {\"done\": True, \"response\": \"inert\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 20,
          "text": "    assert main([\"--live\"], fake, lines.append, {\"OLLAMA_MODEL\": \"test-gen\", \"OLLAMA_EMBED_MODEL\": \"test-embed\"}) == 0",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], fake, lines.append, {\"OLLAMA_MODEL\": \"test-gen\", \"OLLAMA_EMBED_MODEL\": \"test-embed\"}) == 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 21,
          "text": "    assert [path for path, _ in calls] == [\"/api/generate\", \"/api/embed\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert [path for path, _ in calls] == [\"/api/generate\", \"/api/embed\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 22,
          "text": "    assert calls[0][1][\"model\"] == \"test-gen\" and calls[0][1][\"options\"][\"num_predict\"] == 32",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls[0][1][\"model\"] == \"test-gen\" and calls[0][1][\"options\"][\"num_predict\"] == 32"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 23,
          "text": "    assert calls[1][1][\"model\"] == \"test-embed\" and len(calls[1][1][\"input\"]) == 2",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls[1][1][\"model\"] == \"test-embed\" and len(calls[1][1][\"input\"]) == 2"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 24,
          "text": "    assert all(json.loads(line)[\"mode\"] == \"local\" for line in lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert all(json.loads(line)[\"mode\"] == \"local\" for line in lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 25,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 26,
          "text": "def test_invalid_embedding_records_failure_without_payload():",
          "label": "Write tests/test_local_ai_readiness.py: def test_invalid_embedding_records_failure_without_payload():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 27,
          "text": "    lines = []",
          "label": "Write tests/test_local_ai_readiness.py:     lines = []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 28,
          "text": "    def bad_embed(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def bad_embed(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 29,
          "text": "        return {\"done\": True, \"response\": \"private-fixture\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0, 3.0]]}",
          "label": "Write tests/test_local_ai_readiness.py:         return {\"done\": True, \"response\": \"private-fixture\"} if endpoint == \"/api/generate\" else {\"embeddings\": [[1.0], [2.0, 3.0]]}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 30,
          "text": "    assert main([\"--live\"], bad_embed, lines.append, {}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], bad_embed, lines.append, {}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 31,
          "text": "    assert json.loads(lines[1])[\"status\"] == \"error\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[1])[\"status\"] == \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 32,
          "text": "    assert json.loads(lines[-1])[\"status\"] == \"failed\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[-1])[\"status\"] == \"failed\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 33,
          "text": "    assert \"private-fixture\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"private-fixture\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 34,
          "text": "",
          "label": "Write tests/test_local_ai_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 35,
          "text": "def test_generation_failure_stops_before_embedding():",
          "label": "Write tests/test_local_ai_readiness.py: def test_generation_failure_stops_before_embedding():"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 36,
          "text": "    calls, lines = [], []",
          "label": "Write tests/test_local_ai_readiness.py:     calls, lines = [], []"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 37,
          "text": "    def broken(endpoint, payload):",
          "label": "Write tests/test_local_ai_readiness.py:     def broken(endpoint, payload):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 38,
          "text": "        calls.append(endpoint)",
          "label": "Write tests/test_local_ai_readiness.py:         calls.append(endpoint)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 39,
          "text": "        raise OSError(\"inert-private-error\")",
          "label": "Write tests/test_local_ai_readiness.py:         raise OSError(\"inert-private-error\")"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 40,
          "text": "    assert main([\"--live\"], broken, lines.append, {}) == 1",
          "label": "Write tests/test_local_ai_readiness.py:     assert main([\"--live\"], broken, lines.append, {}) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 41,
          "text": "    assert calls == [\"/api/generate\"]",
          "label": "Write tests/test_local_ai_readiness.py:     assert calls == [\"/api/generate\"]"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 42,
          "text": "    assert json.loads(lines[0])[\"status\"] == \"error\"",
          "label": "Write tests/test_local_ai_readiness.py:     assert json.loads(lines[0])[\"status\"] == \"error\""
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_local_ai_readiness.py",
          "at": 43,
          "text": "    assert \"inert-private-error\" not in \"\\n\".join(lines)",
          "label": "Write tests/test_local_ai_readiness.py:     assert \"inert-private-error\" not in \"\\n\".join(lines)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python local_ai_readiness.py",
          "label": "Execute the deterministic, no-network trace fixture",
          "output": "Observed: two successful fixture stage events with one trace ID and a summary reporting embedding_dimensions: 3."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the original and new offline tests",
          "output": "............. [100%]\n13 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --env-file .env python local_ai_readiness.py --live",
          "label": "Optional: run real generation and embeddings against Ollama",
          "output": "(Conditional learner-only; expected two local stage records and an observed dimension. Not executed during authoring.)"
        },
        {
          "kind": "terminal",
          "command": "ollama ps",
          "label": "Inspect model processes after the optional smoke check",
          "output": "(Illustrative: actual loaded models and resource information, if any.)"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore -v .env",
          "label": "Verify private settings remain excluded",
          "output": "Observed: .env matches the existing Git ignore rule."
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Review the exact source changes",
          "output": " M .env.example\n?? local_ai_readiness.py\n?? tests/test_local_ai_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- .env.example local_ai_readiness.py tests/test_local_ai_readiness.py",
          "label": "Stage the three reviewed paths",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached --check",
          "label": "Verify the staged scope and basic whitespace checks",
          "output": "(Observed: three intended paths; diff check passed.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add traced local AI readiness and offline fixtures\"",
          "label": "Record the observability milestone",
          "output": "(Observed: local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the working tree and hand off",
          "output": "(Observed: clean working tree with local AI readiness commit.)"
        }
      ]
    },
    {
      "id": 8,
      "title": "Supporting Toolchain",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Resume the existing lab after local AI setup",
          "output": "(Illustrative: python-readiness; clean main with local AI readiness commit.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command node,npm,npx -ErrorAction SilentlyContinue",
          "label": "Locate the Node.js executable and package tools",
          "output": "Node, npm and npx available in authoring environment; Windows paths illustrative."
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id OpenJS.NodeJS.LTS",
          "label": "Conditionally install a compatible LTS release",
          "output": "(Illustrative learner-only installation; use official requirements and current patched LTS release.)"
        },
        {
          "kind": "terminal",
          "command": "node --version",
          "label": "Verify Node.js version",
          "output": "v24.22.3 (observed in authoring environment)"
        },
        {
          "kind": "terminal",
          "command": "npm --version; npx --version",
          "label": "Verify the JavaScript package tooling",
          "output": "11.19.1\n11.19.1 (observed)"
        },
        {
          "kind": "terminal",
          "command": "node -e \"console.log(JSON.stringify({node:process.versions.node,platform:process.platform}))\"",
          "label": "Run a tiny JavaScript runtime smoke check",
          "output": "{\"node\":\"24.22.3\",\"platform\":\"linux\"} (observed; learner platform may be win32)"
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector version engines --offline --json",
          "label": "Check cached package metadata first",
          "output": "Observed: ENOTCACHED; no cached registry response."
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector version engines --json --fetch-retries=0 --fetch-timeout=5000",
          "label": "Retrieve current version and runtime requirements",
          "output": "{\"version\":\"2.18.0\",\"engines\":{\"node\":\"^22.23.4 || ^24.22.1 || >=26.12.1\"}} (observed registry metadata)"
        },
        {
          "kind": "terminal",
          "command": "npm view @modelcontextprotocol/inspector@2.18.0 dist.integrity --json",
          "label": "Inspect the selected package integrity metadata",
          "output": "\"sha512-LUjXAQ+lzHUEYakbs8gYwKHbo8DiEO/gkT0yZxtC1LVDPX/3KgprBQpPvyneyZVflYDhAy+dX6/1A/UX3xDB/w==\" (observed registry metadata; tarball not installed or executed)"
        },
        {
          "kind": "terminal",
          "command": "npx @modelcontextprotocol/inspector@2.18.0",
          "label": "Conditional learner-only: launch the reviewed Inspector later",
          "output": "(Not executed in authoring; may download and execute npm package code, start local UI/server.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Command ffmpeg,ffprobe -ErrorAction SilentlyContinue",
          "label": "Discover both media executables",
          "output": "FFmpeg and FFprobe available in authoring environment; Windows paths illustrative."
        },
        {
          "kind": "terminal",
          "command": "winget install --exact --id Gyan.FFmpeg",
          "label": "Conditionally install a trusted Windows FFmpeg build",
          "output": "(Illustrative: review the selected package source and install only if absent.)"
        },
        {
          "kind": "terminal",
          "command": "ffmpeg -version; ffprobe -version",
          "label": "Verify the media tool versions",
          "output": "ffmpeg / ffprobe 7.1.5 (observed Linux build; workstation versions may differ)."
        },
        {
          "kind": "terminal",
          "command": "ffmpeg -hide_banner -filters | Select-String ' sine '; ffmpeg -hide_banner -encoders | Select-String 'pcm_s16le'",
          "label": "Inspect the required filter and encoder",
          "output": "Observed: sine audio source and pcm_s16le encoder available."
        },
        {
          "kind": "create",
          "file": "python-readiness/toolchain_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'toolchain_readiness.py')) { New-Item -ItemType File -Path 'toolchain_readiness.py' }",
          "label": "Create toolchain_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 0,
          "text": "import json",
          "label": "Write toolchain_readiness.py: import json"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 1,
          "text": "import subprocess",
          "label": "Write toolchain_readiness.py: import subprocess"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 2,
          "text": "from pathlib import Path",
          "label": "Write toolchain_readiness.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 3,
          "text": "from tempfile import TemporaryDirectory",
          "label": "Write toolchain_readiness.py: from tempfile import TemporaryDirectory"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 4,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 5,
          "text": "def run_command(args):",
          "label": "Write toolchain_readiness.py: def run_command(args):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 6,
          "text": "    return subprocess.run(args, check=True, capture_output=True, text=True, timeout=30).stdout",
          "label": "Write toolchain_readiness.py:     return subprocess.run(args, check=True, capture_output=True, text=True, timeout=30).stdout"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 7,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 8,
          "text": "def valid_media(data):",
          "label": "Write toolchain_readiness.py: def valid_media(data):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 9,
          "text": "    streams = data.get('streams', [])",
          "label": "Write toolchain_readiness.py:     streams = data.get('streams', [])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 10,
          "text": "    if len(streams) != 1:",
          "label": "Write toolchain_readiness.py:     if len(streams) != 1:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 11,
          "text": "        return False",
          "label": "Write toolchain_readiness.py:         return False"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 12,
          "text": "    audio = streams[0]",
          "label": "Write toolchain_readiness.py:     audio = streams[0]"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 13,
          "text": "    duration = float(data.get('format', {}).get('duration', 0))",
          "label": "Write toolchain_readiness.py:     duration = float(data.get('format', {}).get('duration', 0))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 14,
          "text": "    return (audio.get('codec_name') == 'pcm_s16le'",
          "label": "Write toolchain_readiness.py:     return (audio.get('codec_name') == 'pcm_s16le'"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 15,
          "text": "            and audio.get('sample_rate') == '16000'",
          "label": "Write toolchain_readiness.py:             and audio.get('sample_rate') == '16000'"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 16,
          "text": "            and audio.get('channels') == 1",
          "label": "Write toolchain_readiness.py:             and audio.get('channels') == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 17,
          "text": "            and 0.95 <= duration <= 1.05)",
          "label": "Write toolchain_readiness.py:             and 0.95 <= duration <= 1.05)"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 18,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 19,
          "text": "def main(run=run_command):",
          "label": "Write toolchain_readiness.py: def main(run=run_command):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 20,
          "text": "    try:",
          "label": "Write toolchain_readiness.py:     try:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 21,
          "text": "        node = json.loads(run(['node', '-e', 'console.log(JSON.stringify({node:process.versions.node}))']))",
          "label": "Write toolchain_readiness.py:         node = json.loads(run(['node', '-e', 'console.log(JSON.stringify({node:process.versions.node}))']))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 22,
          "text": "        if not isinstance(node.get('node'), str) or not node['node']:",
          "label": "Write toolchain_readiness.py:         if not isinstance(node.get('node'), str) or not node['node']:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 23,
          "text": "            raise ValueError('missing Node version')",
          "label": "Write toolchain_readiness.py:             raise ValueError('missing Node version')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 24,
          "text": "        with TemporaryDirectory(prefix='day0-media-') as folder:",
          "label": "Write toolchain_readiness.py:         with TemporaryDirectory(prefix='day0-media-') as folder:"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 25,
          "text": "            source = str(Path(folder) / 'source.wav')",
          "label": "Write toolchain_readiness.py:             source = str(Path(folder) / 'source.wav')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 26,
          "text": "            output = str(Path(folder) / 'normalized.wav')",
          "label": "Write toolchain_readiness.py:             output = str(Path(folder) / 'normalized.wav')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 27,
          "text": "            run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi',",
          "label": "Write toolchain_readiness.py:             run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'lavfi',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 28,
          "text": "                 '-i', 'sine=frequency=440:duration=1:sample_rate=48000',",
          "label": "Write toolchain_readiness.py:                  '-i', 'sine=frequency=440:duration=1:sample_rate=48000',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 29,
          "text": "                 '-ac', '2', '-c:a', 'pcm_s16le', source])",
          "label": "Write toolchain_readiness.py:                  '-ac', '2', '-c:a', 'pcm_s16le', source])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 30,
          "text": "            run(['ffmpeg', '-nostdin', '-v', 'error', '-i', source,",
          "label": "Write toolchain_readiness.py:             run(['ffmpeg', '-nostdin', '-v', 'error', '-i', source,"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 31,
          "text": "                 '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output])",
          "label": "Write toolchain_readiness.py:                  '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', output])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 32,
          "text": "            media = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'a:0',",
          "label": "Write toolchain_readiness.py:             media = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'a:0',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 33,
          "text": "                '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration',",
          "label": "Write toolchain_readiness.py:                 '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 34,
          "text": "                '-of', 'json', output]))",
          "label": "Write toolchain_readiness.py:                 '-of', 'json', output]))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 35,
          "text": "            if not valid_media(media):",
          "label": "Write toolchain_readiness.py:             if not valid_media(media):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 36,
          "text": "                raise ValueError('unexpected normalized media')",
          "label": "Write toolchain_readiness.py:                 raise ValueError('unexpected normalized media')"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 37,
          "text": "        print(json.dumps({'status': 'ok', 'node': node['node'], 'codec': 'pcm_s16le',",
          "label": "Write toolchain_readiness.py:         print(json.dumps({'status': 'ok', 'node': node['node'], 'codec': 'pcm_s16le',"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 38,
          "text": "                          'sample_rate': 16000, 'channels': 1, 'duration_seconds': duration_value(media)}))",
          "label": "Write toolchain_readiness.py:                           'sample_rate': 16000, 'channels': 1, 'duration_seconds': duration_value(media)}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 39,
          "text": "        return 0",
          "label": "Write toolchain_readiness.py:         return 0"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 40,
          "text": "    except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError):",
          "label": "Write toolchain_readiness.py:     except (OSError, subprocess.SubprocessError, ValueError, TypeError, AttributeError):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 41,
          "text": "        print(json.dumps({'status': 'failed'}))",
          "label": "Write toolchain_readiness.py:         print(json.dumps({'status': 'failed'}))"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 42,
          "text": "        return 1",
          "label": "Write toolchain_readiness.py:         return 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 43,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 44,
          "text": "def duration_value(media):",
          "label": "Write toolchain_readiness.py: def duration_value(media):"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 45,
          "text": "    return float(media['format']['duration'])",
          "label": "Write toolchain_readiness.py:     return float(media['format']['duration'])"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 46,
          "text": "",
          "label": "Write toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 47,
          "text": "if __name__ == '__main__':",
          "label": "Write toolchain_readiness.py: if __name__ == '__main__':"
        },
        {
          "kind": "add",
          "file": "python-readiness/toolchain_readiness.py",
          "at": 48,
          "text": "    raise SystemExit(main())",
          "label": "Write toolchain_readiness.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_toolchain_readiness.py')) { New-Item -ItemType File -Path 'tests/test_toolchain_readiness.py' }",
          "label": "Create tests/test_toolchain_readiness.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 0,
          "text": "import pytest",
          "label": "Write tests/test_toolchain_readiness.py: import pytest"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 1,
          "text": "from toolchain_readiness import main, valid_media",
          "label": "Write tests/test_toolchain_readiness.py: from toolchain_readiness import main, valid_media"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 3,
          "text": "def metadata(codec='pcm_s16le', rate='16000', channels=1, duration='1.0'):",
          "label": "Write tests/test_toolchain_readiness.py: def metadata(codec='pcm_s16le', rate='16000', channels=1, duration='1.0'):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 4,
          "text": "    return {'streams': [{'codec_name': codec, 'sample_rate': rate, 'channels': channels}],",
          "label": "Write tests/test_toolchain_readiness.py:     return {'streams': [{'codec_name': codec, 'sample_rate': rate, 'channels': channels}],"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 5,
          "text": "            'format': {'duration': duration}}",
          "label": "Write tests/test_toolchain_readiness.py:             'format': {'duration': duration}}"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 6,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 7,
          "text": "@pytest.mark.parametrize('data,expected', [",
          "label": "Write tests/test_toolchain_readiness.py: @pytest.mark.parametrize('data,expected', ["
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 8,
          "text": "    (metadata(), True), (metadata(rate='48000'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(), True), (metadata(rate='48000'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 9,
          "text": "    (metadata(channels=2), False), (metadata(duration='2.0'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(channels=2), False), (metadata(duration='2.0'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 10,
          "text": "    (metadata(codec='mp3'), False),",
          "label": "Write tests/test_toolchain_readiness.py:     (metadata(codec='mp3'), False),"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 11,
          "text": "])",
          "label": "Write tests/test_toolchain_readiness.py: ])"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 12,
          "text": "def test_media_contract(data, expected):",
          "label": "Write tests/test_toolchain_readiness.py: def test_media_contract(data, expected):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 13,
          "text": "    assert valid_media(data) is expected",
          "label": "Write tests/test_toolchain_readiness.py:     assert valid_media(data) is expected"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 14,
          "text": "",
          "label": "Write tests/test_toolchain_readiness.py: "
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 15,
          "text": "def test_missing_tool_returns_failure(capsys):",
          "label": "Write tests/test_toolchain_readiness.py: def test_missing_tool_returns_failure(capsys):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 16,
          "text": "    def unavailable(args):",
          "label": "Write tests/test_toolchain_readiness.py:     def unavailable(args):"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 17,
          "text": "        raise FileNotFoundError('inert-local-path')",
          "label": "Write tests/test_toolchain_readiness.py:         raise FileNotFoundError('inert-local-path')"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 18,
          "text": "    assert main(unavailable) == 1",
          "label": "Write tests/test_toolchain_readiness.py:     assert main(unavailable) == 1"
        },
        {
          "kind": "add",
          "file": "python-readiness/tests/test_toolchain_readiness.py",
          "at": 19,
          "text": "    assert capsys.readouterr().out.strip() == '{\"status\": \"failed\"}'",
          "label": "Write tests/test_toolchain_readiness.py:     assert capsys.readouterr().out.strip() == '{\"status\": \"failed\"}'"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python toolchain_readiness.py",
          "label": "Run the real JavaScript and FFmpeg smoke check",
          "output": "(Observed: {\"status\":\"ok\",\"node\":\"24.22.3\",\"codec\":\"pcm_s16le\",\"sample_rate\":16000,\"channels\":1,\"duration_seconds\":1.0})"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the complete regression suite",
          "output": "................... [100%]\n19 passed (observed in authoring environment)."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; Get-ChildItem -Name",
          "label": "Return to the private parent workspace",
          "output": "(Illustrative: source lab and sibling directories.)"
        },
        {
          "kind": "terminal",
          "command": "if (Test-Path source-500-agents) { throw \"Inspect existing clone instead\" } else { git clone --no-recurse-submodules https://github.com/ashishpatel26/500-AI-Agents-Projects.git source-500-agents }",
          "label": "Clone the original repository once, without running its code",
          "output": "Observed: clone succeeded in a separate authoring directory."
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents remote get-url origin",
          "label": "Verify the upstream identity",
          "output": "https://github.com/ashishpatel26/500-AI-Agents-Projects.git (observed)"
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents rev-parse HEAD",
          "label": "Record the exact checked-out commit",
          "output": "e48f78ccf182746d4f01e2093fe2ccd884269656 (observed)"
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents status --short",
          "label": "Confirm the upstream working tree is unmodified",
          "output": "(Observed: no output; clean working tree.)"
        },
        {
          "kind": "terminal",
          "command": "Get-Content source-500-agents\\LICENSE -TotalCount 4",
          "label": "Review the upstream repository license",
          "output": "Observed: MIT License; Copyright (c) 2025 ashishpatel26."
        },
        {
          "kind": "terminal",
          "command": "git -C source-500-agents ls-files agents/01-web-research-agent",
          "label": "Inspect one candidate's tracked file layout",
          "output": "Observed: .env.example, README.md, agent.py, metadata.yaml and requirements.txt under agents/01-web-research-agent."
        },
        {
          "kind": "terminal",
          "command": "Set-Location python-readiness; if (-not (Test-Path baseline)) { New-Item -ItemType Directory -Path baseline }",
          "label": "Create a small baseline provenance directory",
          "output": "(Illustrative: baseline directory created inside the readiness lab.)"
        },
        {
          "kind": "create",
          "file": "python-readiness/baseline/source-record.json",
          "language": "json",
          "command": "if (-not (Test-Path 'baseline/source-record.json')) { New-Item -ItemType File -Path 'baseline/source-record.json' }",
          "label": "Create baseline/source-record.json",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 0,
          "text": "{",
          "label": "Write baseline/source-record.json: {"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 1,
          "text": "  \"repository\": \"https://github.com/ashishpatel26/500-AI-Agents-Projects.git\",",
          "label": "Write baseline/source-record.json:   \"repository\": \"https://github.com/ashishpatel26/500-AI-Agents-Projects.git\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 2,
          "text": "  \"revision\": \"e48f78ccf182746d4f01e2093fe2ccd884269656\",",
          "label": "Write baseline/source-record.json:   \"revision\": \"e48f78ccf182746d4f01e2093fe2ccd884269656\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 3,
          "text": "  \"root_license\": \"MIT\",",
          "label": "Write baseline/source-record.json:   \"root_license\": \"MIT\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 4,
          "text": "  \"inspected_example\": \"agents/01-web-research-agent\",",
          "label": "Write baseline/source-record.json:   \"inspected_example\": \"agents/01-web-research-agent\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 5,
          "text": "  \"baseline_path\": null,",
          "label": "Write baseline/source-record.json:   \"baseline_path\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 6,
          "text": "  \"run_command\": null,",
          "label": "Write baseline/source-record.json:   \"run_command\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 7,
          "text": "  \"dataset_revision\": null,",
          "label": "Write baseline/source-record.json:   \"dataset_revision\": null,"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 8,
          "text": "  \"baseline_status\": \"not-run\",",
          "label": "Write baseline/source-record.json:   \"baseline_status\": \"not-run\","
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 9,
          "text": "  \"metrics\": null",
          "label": "Write baseline/source-record.json:   \"metrics\": null"
        },
        {
          "kind": "add",
          "file": "python-readiness/baseline/source-record.json",
          "at": 10,
          "text": "}",
          "label": "Write baseline/source-record.json: }"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -c \"import json; from pathlib import Path; d = json.loads(Path('baseline/source-record.json').read_text()); assert d['baseline_status'] == 'not-run' and d['metrics'] is None; print('Source record valid; no baseline metrics measured')\"",
          "label": "Validate the baseline record without pretending to run a benchmark",
          "output": "Source record valid; no baseline metrics measured (observed)."
        },
        {
          "kind": "terminal",
          "command": "git status --short --untracked-files=all",
          "label": "Review new files and confirm upstream clone is outside the repository",
          "output": "?? baseline/source-record.json\n?? tests/test_toolchain_readiness.py\n?? toolchain_readiness.py"
        },
        {
          "kind": "terminal",
          "command": "git add -- toolchain_readiness.py tests/test_toolchain_readiness.py baseline/source-record.json",
          "label": "Stage the three intended files",
          "output": "(Observed in authoring lab: three source files staged.)"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached --check",
          "label": "Review the staged scope and whitespace",
          "output": "(Observed: three intended paths; diff check passed.)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Verify supporting toolchain and record baseline provenance\"",
          "label": "Commit the supporting-toolchain milestone",
          "output": "(Observed: local commit created.)"
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify the clean repository and hand off to Phase 9",
          "output": "(Observed: clean working tree with supporting-toolchain commit.)"
        }
      ]
    },
    {
      "id": 9,
      "title": "Reusable Project Foundation",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location; git status -sb",
          "label": "Close the readiness lab milestone",
          "output": "(Illustrative: python-readiness, clean working tree.)"
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; Get-ChildItem -Name",
          "label": "Inspect the parent workspace",
          "output": "(Illustrative: python-readiness, source-500-agents and other sibling folders.)"
        },
        {
          "kind": "terminal",
          "command": "uv init --bare --vcs none --python 3.12 --name agent-template agent-template",
          "label": "Initialize an independent uv project",
          "output": "Observed: a new template pyproject.toml was initialized."
        },
        {
          "kind": "terminal",
          "command": "Set-Location agent-template; uv python pin 3.12",
          "label": "Pin the independent template interpreter",
          "output": "Observed: .python-version set to 3.12."
        },
        {
          "kind": "create",
          "file": "agent-template/.python-version",
          "language": "text",
          "command": "Get-Content .python-version",
          "label": "Capture the generated Python pin",
          "output": "3.12",
          "generatedLines": [
            "3.12"
          ]
        },
        {
          "kind": "terminal",
          "command": "New-Item -ItemType Directory -Path src,api,ui,evals,tests,baseline,docs; New-Item -ItemType Directory -Path src/my_agent,evals/results",
          "label": "Create the standard project directories",
          "output": "(Illustrative: source, API, UI, evaluations/results, tests, baseline and docs.)"
        },
        {
          "kind": "create",
          "file": "agent-template/.gitignore",
          "language": "text",
          "command": "if (-not (Test-Path '.gitignore')) { New-Item -ItemType File -Path '.gitignore' }",
          "label": "Create .gitignore",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 0,
          "text": ".venv/",
          "label": "Write .gitignore: .venv/"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 1,
          "text": "__pycache__/",
          "label": "Write .gitignore: __pycache__/"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 2,
          "text": ".pytest_cache/",
          "label": "Write .gitignore: .pytest_cache/"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 3,
          "text": ".env",
          "label": "Write .gitignore: .env"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 4,
          "text": ".env.*",
          "label": "Write .gitignore: .env.*"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 5,
          "text": "!.env.example",
          "label": "Write .gitignore: !.env.example"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 6,
          "text": ".streamlit/secrets.toml",
          "label": "Write .gitignore: .streamlit/secrets.toml"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 7,
          "text": "dist/",
          "label": "Write .gitignore: dist/"
        },
        {
          "kind": "add",
          "file": "agent-template/.gitignore",
          "at": 8,
          "text": "evals/results/latest.json",
          "label": "Write .gitignore: evals/results/latest.json"
        },
        {
          "kind": "create",
          "file": "agent-template/.env.example",
          "language": "text",
          "command": "if (-not (Test-Path '.env.example')) { New-Item -ItemType File -Path '.env.example' }",
          "label": "Create .env.example",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 0,
          "text": "# Public template: fill secrets only in an ignored .env.",
          "label": "Write .env.example: # Public template: fill secrets only in an ignored .env."
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 1,
          "text": "AGENT_MODE=fixture",
          "label": "Write .env.example: AGENT_MODE=fixture"
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 2,
          "text": "OPENAI_API_KEY=",
          "label": "Write .env.example: OPENAI_API_KEY="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 3,
          "text": "LLM_MODEL=",
          "label": "Write .env.example: LLM_MODEL="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 4,
          "text": "FAST_MODEL=",
          "label": "Write .env.example: FAST_MODEL="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 5,
          "text": "TAVILY_API_KEY=",
          "label": "Write .env.example: TAVILY_API_KEY="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 6,
          "text": "LANGSMITH_TRACING=false",
          "label": "Write .env.example: LANGSMITH_TRACING=false"
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 7,
          "text": "LANGSMITH_API_KEY=",
          "label": "Write .env.example: LANGSMITH_API_KEY="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 8,
          "text": "LANGSMITH_AGENT_ID=",
          "label": "Write .env.example: LANGSMITH_AGENT_ID="
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 9,
          "text": "LANGSMITH_AGENT_ENVIRONMENT=local",
          "label": "Write .env.example: LANGSMITH_AGENT_ENVIRONMENT=local"
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 10,
          "text": "LANGSMITH_HIDE_INPUTS=true",
          "label": "Write .env.example: LANGSMITH_HIDE_INPUTS=true"
        },
        {
          "kind": "add",
          "file": "agent-template/.env.example",
          "at": 11,
          "text": "LANGSMITH_HIDE_OUTPUTS=true",
          "label": "Write .env.example: LANGSMITH_HIDE_OUTPUTS=true"
        },
        {
          "kind": "terminal",
          "command": "uv add fastapi uvicorn streamlit",
          "label": "Resolve the API and UI framework dependencies",
          "output": "Observed: the registry resolved and installed FastAPI, Uvicorn and Streamlit with transitive dependencies."
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/__init__.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/__init__.py')) { New-Item -ItemType File -Path 'src/my_agent/__init__.py' }",
          "label": "Create src/my_agent/__init__.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/__init__.py",
          "at": 0,
          "text": "\"\"\"Reusable, deterministic agent fixture.\"\"\"",
          "label": "Write src/my_agent/__init__.py: \"\"\"Reusable, deterministic agent fixture.\"\"\""
        },
        {
          "kind": "terminal",
          "command": "[Editor] Rename project to my-agent; constrain Python to >=3.12,<3.13; add uv_build backend",
          "label": "Configure the actual packaged project",
          "output": "Observed: metadata updated and the package built successfully."
        },
        {
          "kind": "terminal",
          "command": "uv add pydantic; uv add --dev pytest httpx",
          "label": "Add direct schema and development test dependencies",
          "output": "Observed: final resolution contains 49 packages; package built and installed."
        },
        {
          "kind": "create",
          "file": "agent-template/pyproject.toml",
          "language": "toml",
          "command": "Get-Content pyproject.toml",
          "label": "Create pyproject.toml",
          "output": "(Captured final uv metadata; replay reconstructs the reviewed file line by line.)"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 0,
          "text": "[project]",
          "label": "Write pyproject.toml: [project]"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 1,
          "text": "name = \"my-agent\"",
          "label": "Write pyproject.toml: name = \"my-agent\""
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 2,
          "text": "version = \"0.1.0\"",
          "label": "Write pyproject.toml: version = \"0.1.0\""
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 3,
          "text": "requires-python = \">=3.12,<3.13\"",
          "label": "Write pyproject.toml: requires-python = \">=3.12,<3.13\""
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 4,
          "text": "dependencies = [",
          "label": "Write pyproject.toml: dependencies = ["
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 5,
          "text": "    \"fastapi>=0.165.2\",",
          "label": "Write pyproject.toml:     \"fastapi>=0.165.2\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 6,
          "text": "    \"pydantic>=2.14.4\",",
          "label": "Write pyproject.toml:     \"pydantic>=2.14.4\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 7,
          "text": "    \"streamlit>=1.68.0\",",
          "label": "Write pyproject.toml:     \"streamlit>=1.68.0\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 8,
          "text": "    \"uvicorn>=0.55.0\",",
          "label": "Write pyproject.toml:     \"uvicorn>=0.55.0\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 9,
          "text": "]",
          "label": "Write pyproject.toml: ]"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 10,
          "text": "",
          "label": "Write pyproject.toml: "
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 11,
          "text": "[build-system]",
          "label": "Write pyproject.toml: [build-system]"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 12,
          "text": "requires = [\"uv_build>=0.13.9,<0.14.0\"]",
          "label": "Write pyproject.toml: requires = [\"uv_build>=0.13.9,<0.14.0\"]"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 13,
          "text": "build-backend = \"uv_build\"",
          "label": "Write pyproject.toml: build-backend = \"uv_build\""
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 14,
          "text": "",
          "label": "Write pyproject.toml: "
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 15,
          "text": "[dependency-groups]",
          "label": "Write pyproject.toml: [dependency-groups]"
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 16,
          "text": "dev = [",
          "label": "Write pyproject.toml: dev = ["
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 17,
          "text": "    \"httpx>=0.29.0\",",
          "label": "Write pyproject.toml:     \"httpx>=0.29.0\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 18,
          "text": "    \"pytest>=9.2.0\",",
          "label": "Write pyproject.toml:     \"pytest>=9.2.0\","
        },
        {
          "kind": "add",
          "file": "agent-template/pyproject.toml",
          "at": 19,
          "text": "]",
          "label": "Write pyproject.toml: ]"
        },
        {
          "kind": "create",
          "file": "agent-template/uv.lock",
          "language": "toml",
          "command": "uv lock --check",
          "label": "Capture the actual generated dependency lock",
          "output": "Observed: resolved 49 packages; valid lock (762 lines).",
          "generatedLines": [
            "version = 1",
            "revision = 5",
            "requires-python = \"==3.12.*\"",
            "resolution-markers = [",
            "    \"sys_platform == 'win32'\",",
            "    \"sys_platform == 'emscripten'\",",
            "    \"sys_platform != 'emscripten' and sys_platform != 'win32'\",",
            "]",
            "",
            "[[package]]",
            "name = \"altair\"",
            "version = \"6.3.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"jinja2\" },",
            "    { name = \"jsonschema\" },",
            "    { name = \"narwhals\" },",
            "    { name = \"packaging\" },",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/e8/de/9731304fae332b5783fdc3ed18531dfaf4a3cc62a66aaaa74c047355b70f/altair-6.3.0.tar.gz\", hash = \"sha256:fa632121aca6d0fcb198a3d8a9f7d937fa5b7518ec947951cfffb44e736d97c8\", size = 766362, upload-time = \"2026-09-15T06:38:03.623Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/ca/b9/10a8bb13a0462e0bc4e02c0b7b8237dc24ab590f5bb4be94bec5e8f1d532/altair-6.3.0-py3-none-any.whl\", hash = \"sha256:7defb6ca730676dfc99a299768e2769f51585fcb3dc960ea71aacc368929d65e\", size = 797192, upload-time = \"2026-09-15T06:38:01.791Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"annotated-doc\"",
            "version = \"0.0.7\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/0b/7d/bdbf3062e5dae31da8b3de1e3269110beb93d268df4a7f6d22b167c6cee0/annotated_doc-0.0.7.tar.gz\", hash = \"sha256:0a30ef8f5322a4173720ae6712dc9a5e58f5a19868f3f167b4b5778db066c2b5\", size = 10764, upload-time = \"2026-11-18T11:06:55.181Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/5e/b1/9530d6bee606979d54501adcc767d958a38929827f11a524b0d93429d2ad/annotated_doc-0.0.7-py3-none-any.whl\", hash = \"sha256:6bc31bbbec6dfaaedc1676dbc11dbda96fe22a2b5c400e9ebad113fec44a9dc6\", size = 5286, upload-time = \"2026-11-18T11:06:54.096Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"annotated-types\"",
            "version = \"0.8.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/5f/56/a8120250d128bed162cd73c76d45f6ef9991f3e068f62a8ee060afa3104a/annotated_types-0.8.0.tar.gz\", hash = \"sha256:13b2beaad985e05e2d6407ee4c4f35590b11f8d693a258a561055cac8f64cab7\", size = 15893, upload-time = \"2026-07-23T20:16:13.995Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/99/91/8acff4f5e50511b911bbccb72b8628a49c68ce14148cd9f6431094859a90/annotated_types-0.8.0-py3-none-any.whl\", hash = \"sha256:f072f4d804ea359e4eaf198b1af7a8b0943881a87f31bb764f8bf219bb9419e0\", size = 13427, upload-time = \"2026-07-23T20:16:12.938Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"anyio\"",
            "version = \"4.16.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"idna\" },",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/a1/98/7e457a3b014976887a050561955c0b76e1e7e2d6e27b78ecef2ef80518f2/anyio-4.16.0.tar.gz\", hash = \"sha256:59bb03251907983d1603d27c3087ddb1e93299ea2163adcdba37899a4fb12ffb\", size = 310971, upload-time = \"2026-11-01T11:20:07.282Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/a9/16/7757fb84c819accc7d7e9af5291b261e4abb8627ee040f99e7d35ef2457a/anyio-4.16.0-py3-none-any.whl\", hash = \"sha256:c66ae634e0b8228396b801741beb3294326d4b6102f7bba4041c0dfb58c29026\", size = 134521, upload-time = \"2026-11-01T11:20:05.59Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"attrs\"",
            "version = \"26.1.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/9a/8e/82a0fe20a541c03148528be8cac2408564a6c9a0cc7e9171802bc1d26985/attrs-26.1.0.tar.gz\", hash = \"sha256:d03ceb89cb322a8fd706d4fb91940737b6642aa36998fe130a9bc96c985eff32\", size = 952055, upload-time = \"2026-03-19T14:22:25.026Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/64/b4/17d4b0b2a2dc85a6df63d1157e028ed19f90d4cd97c36717afef2bc2f395/attrs-26.1.0-py3-none-any.whl\", hash = \"sha256:c647aa4a12dfbad9333ca4e71fe62ddc36f4e63b2d260a37a8b83d2f043ac309\", size = 67548, upload-time = \"2026-03-19T14:22:23.645Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"certifi\"",
            "version = \"2026.11.20\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/51/33/4cd27639502f010084bcef7a2036391dd637439901341ce1a530f36f6e51/certifi-2026.11.20.tar.gz\", hash = \"sha256:af1cb240a8133f105aa52684a3a3258339d7f2fd0bd4e2812698ff5cf5588c4e\", size = 128901, upload-time = \"2026-11-20T23:37:49.522Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/6d/39/5eec3296860b94ac20bb8ed807725b88f6adfab3f343df592afd975f5f86/certifi-2026.11.20-py3-none-any.whl\", hash = \"sha256:7422df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f\", size = 127913, upload-time = \"2026-11-20T23:37:48.117Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"charset-normalizer\"",
            "version = \"3.5.3\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/c2/c3/cae6d3bdefd96a941ffc247c714ac4babc488a69012e11c058f6c17c6c47/charset_normalizer-3.5.3.tar.gz\", hash = \"sha256:a250888753faa289e2997962fbb17c4960cbdb58575533ca6fceee68c224bdff\", size = 189359, upload-time = \"2026-11-23T02:46:51.755Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/c6/3b/df144a2ee54de30605fb046b80c5948dca47499383e5efecfbca3c46c2f7/charset_normalizer-3.5.3-cp312-cp312-macosx_10_13_universal2.whl\", hash = \"sha256:92bf85ecec3ad6374ae50d870bd1deb34de12bc1158b5fd09036d4c435c6f58c\", size = 388675, upload-time = \"2026-11-23T02:43:56.285Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/67/92/6db11254f4009dd980e17473a0ee4a4b54945df4d8346af4bef8999ab85a/charset_normalizer-3.5.3-cp312-cp312-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl\", hash = \"sha256:e5e4785d8a0adeadfbdf75f4efc357911842674651cbafd7e97f69b11ec3cbc6\", size = 257134, upload-time = \"2026-11-23T02:43:57.512Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/12/9b/2e28514323a452c444c0c0f27a6aae1d6d74a5b255e2cb6d09dbea3c06c5/charset_normalizer-3.5.3-cp312-cp312-manylinux2014_aarch64.manylinux_2_17_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:70f65dd0c2ed79ea2d9776096e9c7d25e398c2c03eb31877753598d201d91784\", size = 239885, upload-time = \"2026-11-23T02:43:58.827Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a7/02/9133fb797235f0e46fd0e13792e1cf2dda23ddc7fc58ff55b4a1556b98d6/charset_normalizer-3.5.3-cp312-cp312-manylinux2014_armv7l.manylinux_2_17_armv7l.manylinux_2_31_armv7l.whl\", hash = \"sha256:6b702d36c565f6c650f4b479488f475b2982132ab8d0840d42b1442462c21056\", size = 240385, upload-time = \"2026-11-23T02:44:00.268Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d4/0f/190e230562c2d6bdbd86d1f310fd2f0ac6989c0a80ce42b71dd97f27a661/charset_normalizer-3.5.3-cp312-cp312-manylinux2014_ppc64le.manylinux_2_17_ppc64le.manylinux_2_28_ppc64le.whl\", hash = \"sha256:dbdd407104ebf2360464ce02c7933c6ffac58bd5b64cdf6ef7dc0e787e782aaf\", size = 275901, upload-time = \"2026-11-23T02:44:01.527Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/39/a4/d0994111d32d5b0b91284aca5c63d0f5c718811a79827c1d55a230d16e37/charset_normalizer-3.5.3-cp312-cp312-manylinux2014_s390x.manylinux_2_17_s390x.manylinux_2_28_s390x.whl\", hash = \"sha256:61f3258f700412c68fde407e7c749ed6930e795ea8f5ead9a40afddefbec12c4\", size = 273855, upload-time = \"2026-11-23T02:44:02.939Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e0/0a/099a0cc4078c2411e4d7f6d9bd71289d69e3095e157c301dc4cf4b2e92bc/charset_normalizer-3.5.3-cp312-cp312-manylinux_2_31_riscv64.manylinux_2_39_riscv64.whl\", hash = \"sha256:aa2476abf8669be493689634bdb79f468a6fe57b005a5126db7e9f61d1954fe2\", size = 256145, upload-time = \"2026-11-23T02:44:04.216Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f3/8b/9db93b3aca912fe1ca5babf4b68376b74940dc23bec67e80f1b4c9ec3886/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:1b2704f4651539eab50ba104a975b96c3cd5246011aa0755d2dd71ac12546644\", size = 241112, upload-time = \"2026-11-23T02:44:05.412Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/bc/9b/cb69867d3ad8c6d177b65cbd716c006dbfeebb09890bf48eb77e162799c6/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_armv7l.whl\", hash = \"sha256:2c4e0050b732ee3dca3676a5f5cf7fbd0c131761c194f1bb1d24c055fad071cf\", size = 244503, upload-time = \"2026-11-23T02:44:06.677Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/54/e1/706d79ce618c4731068ae958c43cf2123ed80b41e378f2dd2fed0956e497/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_ppc64le.whl\", hash = \"sha256:f06e257ee0cc85a7e4ec44f171ae2595fd901c34212f3c9e7ab8fd8621401e99\", size = 276842, upload-time = \"2026-11-23T02:44:08.076Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ac/fb/1f42f866d6f9e15817017c1495bbd90a3ca99e5af7057828d5c07cb98f69/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_riscv64.whl\", hash = \"sha256:396fdf2d4367674531a7c8d54ecabbc8e5131e3a1a06270285eb99f3140143df\", size = 255982, upload-time = \"2026-11-23T02:44:09.328Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3f/b0/a145cebd7a3b787638e64e12a15d2b227f6830a65294d137c70ea4b51482/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_s390x.whl\", hash = \"sha256:b6ea5bf7e3c39f6e56957d82274ac7cfab469590085883fdbc86e754cde76b11\", size = 274691, upload-time = \"2026-11-23T02:44:10.546Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/fe/a1/172b880e2666371817666fff6b9e43cf0e50e8be91e38158fab8c83c29ba/charset_normalizer-3.5.3-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:366f5efe95a6149ecbcebf779c2594a6a4ff6fc116402826c72ed0eccd6aabe9\", size = 259298, upload-time = \"2026-11-23T02:44:11.73Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2a/66/ac0ae9f9bdd82fd619c61763115c6aad5cc537234923bb4fc131749545ca/charset_normalizer-3.5.3-cp312-cp312-win32.whl\", hash = \"sha256:020cabbb90926b2d8b022a5e057ab349f28844b61f34117323fc08c2971915e3\", size = 185505, upload-time = \"2026-11-23T02:44:12.862Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/82/78/7913aa5816c1606298274f47caf208efdd4245a0da1e309a13e518cc007b/charset_normalizer-3.5.3-cp312-cp312-win_amd64.whl\", hash = \"sha256:40b2ba91f0851aa864994b3c7022e4d96d09026717e6a72e44410d6fb3a74a13\", size = 214472, upload-time = \"2026-11-23T02:44:14.041Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/67/bd/59a418223401d7e85ac15d4a0ae978d2fe802f8acdef50d6b55724edc75f/charset_normalizer-3.5.3-cp312-cp312-win_arm64.whl\", hash = \"sha256:948fb3649416a70bcdbb267d79c7048e8aa16e989ab9da09f416e67cdd3d6b8c\", size = 201366, upload-time = \"2026-11-23T02:44:15.264Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/64/57/146cbf75a34eb50a27ca6daf4841a4a13a0726fa05db6f7fe97c8f14f383/charset_normalizer-3.5.3-cp37-abi3-macosx_10_9_universal2.whl\", hash = \"sha256:84356c7b7ddf090e3e4692cb99fc820e6189b5f6662ca7e8589f41095cc8efca\", size = 376114, upload-time = \"2026-11-23T02:46:09.155Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/5f/02/b01868added37f27a6b0fd29e7fa19d0ae52b3fdbfc6fde6b9c98ef377ec/charset_normalizer-3.5.3-cp37-abi3-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl\", hash = \"sha256:26c6ad87bb79628954b52f8f7b9e18ab5cd9667546712ded9689fb7677e630d6\", size = 234407, upload-time = \"2026-11-23T02:46:10.528Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/9b/9c/a8dddbe4ca722fac44bcbb17c08670bd9f1e9d26a481f7129aa2215eff80/charset_normalizer-3.5.3-cp37-abi3-manylinux2014_aarch64.manylinux_2_17_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:d4e7ecaa25f0dae672ac783c2e5aa9054a62e011749d64ff47b887af360a3e82\", size = 222474, upload-time = \"2026-11-23T02:46:11.939Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3f/28/b9d955132ca12845bf4d498cac4cad731d88f7dffcfe9ab26182ba19b9b9/charset_normalizer-3.5.3-cp37-abi3-manylinux2014_armv7l.manylinux_2_17_armv7l.manylinux_2_31_armv7l.whl\", hash = \"sha256:ba26e4d073a4f7f2594676f2ff20ab80a7f03332b81c3f9964e9e53bf2305329\", size = 234588, upload-time = \"2026-11-23T02:46:13.175Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/75/87/5c957d23953540fd53f8bf99f25aca4a73ffaa2621e0c199fa33bea68670/charset_normalizer-3.5.3-cp37-abi3-manylinux2014_ppc64le.manylinux_2_17_ppc64le.manylinux_2_28_ppc64le.whl\", hash = \"sha256:4831fb33e98e92140fa17d4d673a9f49f9c0ddd056115b722858793e4b86b0c5\", size = 264230, upload-time = \"2026-11-23T02:46:14.634Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2e/33/94e72d80177dfc1c68d4250bcfc0ac81c7fffb6fb7692eaba1050839c822/charset_normalizer-3.5.3-cp37-abi3-manylinux2014_s390x.manylinux_2_17_s390x.manylinux_2_28_s390x.whl\", hash = \"sha256:1714ff1ba001da5241a585fbd17a7742a61ad34efb4be8404aca5679f51e53ea\", size = 259027, upload-time = \"2026-11-23T02:46:15.803Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/22/52/2c903fb577eb4fecd1c6e0f426daa4f0af5ae2e2b453985e1995317deeb6/charset_normalizer-3.5.3-cp37-abi3-manylinux_2_31_riscv64.manylinux_2_39_riscv64.whl\", hash = \"sha256:8c4dfcd3269f13dff7f29f9c332d54a4a21f17be818b49e769e111befd4d39e6\", size = 252786, upload-time = \"2026-11-23T02:46:17.024Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a9/6b/f8c6680edbaa937982c3f0e9a9cbc7634135bed7a6633cbccbdefd8e64b7/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_aarch64.whl\", hash = \"sha256:87f7d6c595465a25d33fa3d5215a571a98c4cad00ead3ad18ebfb62adb3d3e6e\", size = 223576, upload-time = \"2026-11-23T02:46:18.245Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/37/24/5ca15b50e452d0b689c152b27ff525b417dde009f0daea1805767a683a3f/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_armv7l.whl\", hash = \"sha256:7c313b46730b4a68bb31450973467313b2c496fefa42ae316b86c186cba74613\", size = 235893, upload-time = \"2026-11-23T02:46:19.448Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e1/c7/4857928626613d6991d3cc045de5d101ebf04dad1b5786facd5bd9d843e3/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_ppc64le.whl\", hash = \"sha256:d313494077f849d8199f36166947785da1eeb36335fda15fde2e8f801ef271b6\", size = 263887, upload-time = \"2026-11-23T02:46:20.811Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/4b/25/c6ddeafc6301f7675089d093219f923db0311bd99c7c6e21cd6f10e97884/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_riscv64.whl\", hash = \"sha256:c08e06fc69750827d7ccebba63ebc97a85e479cd5c9dbdb80f5e08a77b774fdb\", size = 250628, upload-time = \"2026-11-23T02:46:22.044Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f3/1e/2536f55939d911bd638982aba11a2a26d8b5a49926d2d93e3d6cd236e180/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_s390x.whl\", hash = \"sha256:29ac44f5878142128ffe4fa7e041ddc4cc5fafe43983245b9a141908c40b515d\", size = 261092, upload-time = \"2026-11-23T02:46:23.382Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3a/fe/aa2706988f2e4e46e79a488383dfd2f4d166728e046d8ae29cf8466d38e2/charset_normalizer-3.5.3-cp37-abi3-musllinux_1_2_x86_64.whl\", hash = \"sha256:3e8da696ef1935a019c10ec16555a062183ddf6d5901e296edeca4b2a8f84e1d\", size = 236268, upload-time = \"2026-11-23T02:46:24.607Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/6a/79/9264b6a1411dcaf0daa0d58e6915545ddc8b056b53ece56375bcf9776c88/charset_normalizer-3.5.3-cp37-abi3-win32.whl\", hash = \"sha256:4ff5e27478681ef1b13b036baaf9beaf9b4c6990e903c752ad3b8764692c6d6c\", size = 177808, upload-time = \"2026-11-23T02:46:26.059Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a3/a5/cc188879ab8e8a36d295f888335f0a2875e39bcdacc6fe3207427c14036f/charset_normalizer-3.5.3-cp37-abi3-win_amd64.whl\", hash = \"sha256:a5a7e0326566759f9a7bc44f4b9a179cc40a297e09e759b0bc7c848c06347527\", size = 200667, upload-time = \"2026-11-23T02:46:27.221Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d5/a3/4a6047c40414f170ad09a6d44c1a0663914924619304817c2e33d19fae75/charset_normalizer-3.5.3-cp37-abi3-win_arm64.whl\", hash = \"sha256:e4f85c34f9be32ec5568a0668fb8bc029d3e729285fb8fccc38695e185379a9b\", size = 290628, upload-time = \"2026-11-23T02:46:29.06Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d2/0d/07ab8eb9b7015274353eac2add4067bde1ab1b51912bbae505392905eedd/charset_normalizer-3.5.3-py3-none-any.whl\", hash = \"sha256:96e268b0cbda016ac519513294fcd17032264085b600abaac58b93049477e132\", size = 68878, upload-time = \"2026-11-23T02:46:50.665Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"click\"",
            "version = \"8.5.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/45/37/edbf1b0707709013c0cf2e8317e03d97ed29bf4cac709fe328904ae92a38/click-8.5.1.tar.gz\", hash = \"sha256:9bbfada76703fd1d784b83eea012e3e8c6a001a876543ef104fa56aaaeb072b4\", size = 399151, upload-time = \"2026-11-06T17:37:01.021Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/31/7d/164b7ffc8624fe9efb4221bf9af485d5c1e41b9ae118045d2b6dc5457d8b/click-8.5.1-py3-none-any.whl\", hash = \"sha256:8bb5376d2006950386f8c6427613334a2acadc5f559cb80e638d00b4df957e37\", size = 126163, upload-time = \"2026-11-06T17:36:59.287Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"colorama\"",
            "version = \"0.4.6\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/d8/53/6f443c9a4a8358a93a6792e2acffb9d9d5cb0a5cfd8802644b7b1c9a02e4/colorama-0.4.6.tar.gz\", hash = \"sha256:08695f5cb7ed6e0531a20572697297273c47b8cae5a63ffc6d6ed5c201be6e44\", size = 27697, upload-time = \"2022-10-25T02:36:22.414Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/d1/d6/3965ed04c63042e047cb6a3e6ed1a63a35087b6a609aa3a15ed8ac56c221/colorama-0.4.6-py2.py3-none-any.whl\", hash = \"sha256:4f1d9991f5acc0ca119f9d443620b77f9d6b33703e51011c16baf57afb285fc6\", size = 25335, upload-time = \"2022-10-25T02:36:20.889Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"fastapi\"",
            "version = \"0.165.2\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"annotated-doc\" },",
            "    { name = \"anyio\" },",
            "    { name = \"opentelemetry-api\" },",
            "    { name = \"pydantic\" },",
            "    { name = \"starlette\" },",
            "    { name = \"typing-extensions\" },",
            "    { name = \"typing-inspection\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/a4/c9/de721ad29209ed50c8a364d119462c02ff49e53c9116f31586f2b8443766/fastapi-0.165.2.tar.gz\", hash = \"sha256:ffafd88c235d7b710f37f4192ad1cb66ec893ca58dc4af7df7d40914ea703f16\", size = 558982, upload-time = \"2026-12-05T12:53:15.935Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/47/8b/384714796410f3b953ecd5487ba70d0df8ee5dd9021dd9165e598f962e16/fastapi-0.165.2-py3-none-any.whl\", hash = \"sha256:152bb705f68001b485d84082cd542b33629515ec6c17038e4bc868581de8a8c1\", size = 160295, upload-time = \"2026-12-05T12:53:14.663Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"h11\"",
            "version = \"0.16.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/01/ee/02a2c011bdab74c6fb3c75474d40b3052059d95df7e73351460c8588d963/h11-0.16.0.tar.gz\", hash = \"sha256:4e35b956cf45792e4caa5885e69fba00bdbc6ffafbfa020300e549b208ee5ff1\", size = 101250, upload-time = \"2025-04-24T03:35:25.427Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/04/4b/29cac41a4d98d144bf5f6d33995617b185d14b22401f75ca86f384e87ff1/h11-0.16.0-py3-none-any.whl\", hash = \"sha256:63cf8bbe7522de3bf65932fda1d9c2772064ffb3dae62d55932da54b31cb6c86\", size = 37515, upload-time = \"2025-04-24T03:35:24.344Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"httpcore\"",
            "version = \"1.0.9\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"certifi\" },",
            "    { name = \"h11\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/06/94/82699a10bca87a5556c9c59b5963f2d039dbd239f25bc2a63907a05a14cb/httpcore-1.0.9.tar.gz\", hash = \"sha256:6e34463af53fd2ab5d807f399a9b45ea31c3dfa2276f15a2c3f00afff6e176e8\", size = 85484, upload-time = \"2025-04-24T22:06:22.219Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/7e/f5/f66802a942d491edb555dd61e3a9961140fd64c90bce1eafd741609d334d/httpcore-1.0.9-py3-none-any.whl\", hash = \"sha256:2d400746a40668fc9dec9810239072b40b4484b640a8c38fd654a024c7a1bf55\", size = 78784, upload-time = \"2025-04-24T22:06:20.566Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"httpx\"",
            "version = \"0.29.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"anyio\" },",
            "    { name = \"certifi\" },",
            "    { name = \"httpcore\" },",
            "    { name = \"idna\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/9a/d5/b4d2c4d397b7c0222635cd069098f232fb5cba31f6749e77b339e263b52c/httpx-0.29.0.tar.gz\", hash = \"sha256:700928ee6c1f4213795e67c47eba8f8553639069fea89199f71d654e38edc593\", size = 141642, upload-time = \"2026-11-26T15:58:37.028Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/82/c6/dddba524648da23345e446e6413530474e19e44122dba752d34ae7c4ae57/httpx-0.29.0-py3-none-any.whl\", hash = \"sha256:6734dcf742ced6e8018e45d3f9f7728975b6b3e1085a24f3e2c056069d858bd1\", size = 73532, upload-time = \"2026-11-26T15:58:35.703Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"idna\"",
            "version = \"3.21\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/7b/f2/49de8a3ad60ecb57466235a74f9446cf644604ae187b9d8bde736ba95a62/idna-3.21.tar.gz\", hash = \"sha256:13c8b14853c5c336eaab526f3390817e9c8fcd8fa175abdd1a7480a5c94f99cb\", size = 225738, upload-time = \"2026-12-04T01:41:56.416Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/1a/b2/3b613e8a32f9de30d202ae40031f4946248eb716797a3ecb4fc9d9610ef5/idna-3.21-py3-none-any.whl\", hash = \"sha256:387ab0bbea1ee7a196ea5b24eb007bad0242cc3127fe96713939942bc9e720d7\", size = 69750, upload-time = \"2026-12-04T01:41:55.252Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"iniconfig\"",
            "version = \"2.3.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/01/e1/2069291243c926a2ff1cd706c7f3eeb9b62144bf60f77c9fb9ff2fb26bd3/iniconfig-2.3.1.tar.gz\", hash = \"sha256:67f4b9c50da0dedf52af349e7749a80a9057a5031199791b906c3bb3ae878960\", size = 21209, upload-time = \"2026-10-06T22:48:38.076Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/56/43/4ca9e49d27a1fcf6bece6f6aec0ea46bb9112489b93d4b688fb415457bdb/iniconfig-2.3.1-py3-none-any.whl\", hash = \"sha256:9121e2c1fdb355232495be3194c8dfe87ccc2d5dee45947b78e68f499790d7a7\", size = 7552, upload-time = \"2026-10-06T22:48:36.959Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"itsdangerous\"",
            "version = \"2.2.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/9c/cb/8ac0172223afbccb63986cc25049b154ecfb5e85932587206f42317be31d/itsdangerous-2.2.0.tar.gz\", hash = \"sha256:e0050c0b7da1eea53ffaf149c0cfbb5c6e2e2b69c4bef22c81fa6eb73e5f6173\", size = 54410, upload-time = \"2024-04-16T21:28:15.614Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/04/96/92447566d16df59b2a776c0fb82dbc4d9e07cd95062562af01e408583fc4/itsdangerous-2.2.0-py3-none-any.whl\", hash = \"sha256:c6242fc49e35958c8b15141343aa660db5fc54d4f13a1db01a3f5891b98700ef\", size = 16234, upload-time = \"2024-04-16T21:28:14.499Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"jinja2\"",
            "version = \"3.1.6\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"markupsafe\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/df/bf/f7da0350254c0ed7c72f3e33cef02e048281fec7ecec5f032d4aac52226b/jinja2-3.1.6.tar.gz\", hash = \"sha256:0137fb05990d35f1275a587e9aee6d56da821fc83491a0fb838183be43f66d6d\", size = 245115, upload-time = \"2025-03-05T20:05:02.478Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/62/a1/3d680cbfd5f4b8f15abc1d571870c5fc3e594bb582bc3b64ea099db13e56/jinja2-3.1.6-py3-none-any.whl\", hash = \"sha256:85ece4451f492d0c13c5dd7c13a64681a86afae63a5f347908daf103ce6d2f67\", size = 134899, upload-time = \"2025-03-05T20:05:00.369Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"jsonschema\"",
            "version = \"4.26.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"attrs\" },",
            "    { name = \"jsonschema-specifications\" },",
            "    { name = \"referencing\" },",
            "    { name = \"rpds-py\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/b3/fc/e067678238fa451312d4c62bf6e6cf5ec56375422aee02f9cb5f909b3047/jsonschema-4.26.0.tar.gz\", hash = \"sha256:0c26707e2efad8aa1bfc5b7ce170f3fccc2e4918ff85989ba9ffa9facb2be326\", size = 366583, upload-time = \"2026-01-07T13:41:07.246Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/69/90/f63fb5873511e014207a475e2bb4e8b2e570d655b00ac19a9a0ca0a385ee/jsonschema-4.26.0-py3-none-any.whl\", hash = \"sha256:d489f15263b8d200f8387e64b4c3a75f06629559fb73deb8fdfb525f2dab50ce\", size = 90630, upload-time = \"2026-01-07T13:41:05.306Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"jsonschema-specifications\"",
            "version = \"2025.9.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"referencing\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/19/74/a633ee74eb36c44aa6d1095e7cc5569bebf04342ee146178e2d36600708b/jsonschema_specifications-2025.9.1.tar.gz\", hash = \"sha256:b540987f239e745613c7a9176f3edb72b832a4ac465cf02712288397832b5e8d\", size = 32855, upload-time = \"2025-09-08T01:34:59.186Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/41/45/1a4ed80516f02155c51f51e8cedb3c1902296743db0bbc66608a0db2814f/jsonschema_specifications-2025.9.1-py3-none-any.whl\", hash = \"sha256:98802fee3a11ee76ecaca44429fda8a41bff98b00a0f2838151b113f210cc6fe\", size = 18437, upload-time = \"2025-09-08T01:34:57.871Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"markupsafe\"",
            "version = \"3.0.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/38/9b/e422a865e1d5d57d0e509b4e0bf1c1a70a7f6382c29a5aa428df994c8bc8/markupsafe-3.0.4.tar.gz\", hash = \"sha256:2e9ad7dd851bf45fab9f75cbff4cb493fee9979e8d8c7c9c3ee119022518edd6\", size = 153777, upload-time = \"2026-10-02T23:07:22.29Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/81/09/4c59d56b8461ae8eb0d8ba34bb25b7e618547044679d58a82ef9b2479fc1/markupsafe-3.0.4-cp312-cp312-macosx_10_13_x86_64.whl\", hash = \"sha256:61631e08084be9e21a8967ec3139c7616ed7c5e9368e05c86d1b39562c8a57b6\", size = 11658, upload-time = \"2026-10-02T23:04:51.876Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a2/f0/d6613774d86fbf6d145751d43c59875e47a6f9f17daee0aef173bd36d90e/markupsafe-3.0.4-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:0930db9bdc62d22944e10b066448bb65dc9abe9112880c7cab8da54db4284d5f\", size = 12050, upload-time = \"2026-10-02T23:04:52.931Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/0d/f2/8f18e0b806eb13c1f8d07d917a720831ead54253a6dec011fbc78098a6f8/markupsafe-3.0.4-cp312-cp312-manylinux2014_aarch64.manylinux_2_17_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:6a45c3d514f2436064db00d7fc8778d888f0236ebfed649b53d13a59e69ad51b\", size = 24363, upload-time = \"2026-10-02T23:04:53.895Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/60/ce/fa07dbe8a5675558fa36dea033e19995bc783de2dec5f540ccb9030b06aa/markupsafe-3.0.4-cp312-cp312-manylinux2014_armv7l.manylinux_2_17_armv7l.manylinux_2_31_armv7l.whl\", hash = \"sha256:1e1451fab512d1bcc3dc26988ec1edb0b82c2db909132872cd9356070a6b63df\", size = 28525, upload-time = \"2026-10-02T23:04:54.905Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/85/40/be87c01f3868ec217f8a2015089d71c22c8c5a75324822e5ed1cdd87210d/markupsafe-3.0.4-cp312-cp312-manylinux2014_ppc64le.manylinux_2_17_ppc64le.manylinux_2_28_ppc64le.whl\", hash = \"sha256:bd3ce56ae2cbae3ba82b683bc425cd7e48d2ed8b10f3e818186b6f5646d9271c\", size = 24733, upload-time = \"2026-10-02T23:04:56.229Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/4f/a7/aeedb5140afa41fc74c225e9184ab96723a6e873b6ee1c9fede7283456d8/markupsafe-3.0.4-cp312-cp312-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl\", hash = \"sha256:8e124f974786f831d6043728e38296969d3579db8896fe004682f5758e613581\", size = 22985, upload-time = \"2026-10-02T23:04:57.521Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c3/fc/e91352bb08c6a59da3ef0909d457bf95a5f5908fbf151b30a06d9dbcfbb4/markupsafe-3.0.4-cp312-cp312-manylinux_2_31_riscv64.manylinux_2_39_riscv64.whl\", hash = \"sha256:c02e8f18bdedba082cef725942ac823b9b60656db07f7e265cb31618dfd00d77\", size = 22001, upload-time = \"2026-10-02T23:04:58.597Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/5d/f8/bffee5e7d2a3deb59748a797650a48af7e672025cf641a79344a771ad106/markupsafe-3.0.4-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:9f098115c247e11d138ab83a28fa0323c77015007ea2df73ba5fd714dfefd67c\", size = 23793, upload-time = \"2026-10-02T23:04:59.686Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ed/59/b853d6628ecb4d658e1d637224846d5e9bb4adf4f8df97f3be9f29dce2ec/markupsafe-3.0.4-cp312-cp312-musllinux_1_2_armv7l.whl\", hash = \"sha256:d5f93ebbeb8032d47e349328ec8662d973d9b05a70b3c35df1f91fe419b84749\", size = 22640, upload-time = \"2026-10-02T23:05:00.768Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/09/b2/1506df394f0f075797c418d0301498f49e43be194e3ffcb49e6fe6ccf022/markupsafe-3.0.4-cp312-cp312-musllinux_1_2_ppc64le.whl\", hash = \"sha256:64511c54db4e4987aef4c41923235927428729e8174c5dba488429be70a998ed\", size = 24074, upload-time = \"2026-10-02T23:05:01.813Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c7/81/5ed69cda630ac69ef60d06c09ba5a7f84ff66a2e28cf986fd5614ab3c6e6/markupsafe-3.0.4-cp312-cp312-musllinux_1_2_riscv64.whl\", hash = \"sha256:e1a622f13970d81f95d0c72f9dc090dce9085fccfa4c9f2174377ee32bd15786\", size = 21563, upload-time = \"2026-10-02T23:05:03.239Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/0c/fe/fb1e79be0fea60aa32602ebefc9c35a82bb42b4df157285ab7dfec12341a/markupsafe-3.0.4-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:c9a7f43c0b202b334cc9184af09bb8f21d3a209e038efaf106936fb69e6b026e\", size = 23048, upload-time = \"2026-10-02T23:05:04.479Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c8/52/7632a53360671a9b750cdbabaf9cdd89f18b42248b8e4cb42c0b0296e459/markupsafe-3.0.4-cp312-cp312-win32.whl\", hash = \"sha256:f0ec3b750b59375eab5b0fb2b9254810c00a3375be6d789899f1055a1d556237\", size = 14108, upload-time = \"2026-10-02T23:05:05.513Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3f/bf/62495e180b7000aaf30000fff849e933f74264638057176cf46852500adc/markupsafe-3.0.4-cp312-cp312-win_amd64.whl\", hash = \"sha256:11935df9bf455ed0c04eb87bcd720f02b1fe5e02128a9430f23aed6f93336fc7\", size = 14303, upload-time = \"2026-10-02T23:05:06.538Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c5/8e/4c24208776a65878d656996945aacfbfe010d3720d1a98fc0eb8491fc03b/markupsafe-3.0.4-cp312-cp312-win_arm64.whl\", hash = \"sha256:a4bbd2d87dd233b9fc5812160c3d0ffbe42edc22a26ce0469f58479ede633fe9\", size = 14174, upload-time = \"2026-10-02T23:05:07.617Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"my-agent\"",
            "version = \"0.1.0\"",
            "source = { editable = \".\" }",
            "dependencies = [",
            "    { name = \"fastapi\" },",
            "    { name = \"pydantic\" },",
            "    { name = \"streamlit\" },",
            "    { name = \"uvicorn\" },",
            "]",
            "",
            "[package.dev-dependencies]",
            "dev = [",
            "    { name = \"httpx\" },",
            "    { name = \"pytest\" },",
            "]",
            "",
            "[package.metadata]",
            "requires-dist = [",
            "    { name = \"fastapi\", specifier = \">=0.165.2\" },",
            "    { name = \"pydantic\", specifier = \">=2.14.4\" },",
            "    { name = \"streamlit\", specifier = \">=1.68.0\" },",
            "    { name = \"uvicorn\", specifier = \">=0.55.0\" },",
            "]",
            "",
            "[package.metadata.requires-dev]",
            "dev = [",
            "    { name = \"httpx\", specifier = \">=0.29.0\" },",
            "    { name = \"pytest\", specifier = \">=9.2.0\" },",
            "]",
            "",
            "[[package]]",
            "name = \"narwhals\"",
            "version = \"2.30.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/21/bd/32c2662552830d075410d310abde00955c1ade094f51e01ad250e15bc42f/narwhals-2.30.0.tar.gz\", hash = \"sha256:ccd50c05e38f94ced64b2b0835c606d91f28d08b186dbec35e0a43a11a091dd5\", size = 796850, upload-time = \"2026-11-30T14:49:55.254Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/44/ba/8a0631253bf37ddfa3b5723bc1d8f955e77b31ed62ed92698137cc0325ac/narwhals-2.30.0-py3-none-any.whl\", hash = \"sha256:b46b33de7b34d75af41bfcb1e1c4cebf9f0426e2c5d1a72a88e57adae9ffefba\", size = 510243, upload-time = \"2026-11-30T14:49:53.301Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"numpy\"",
            "version = \"2.5.5\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/4e/3a/8770c288c47f0b5c2a786d3c20e79f66fd245f2d42cd232d7cd5e00e83e5/numpy-2.5.5.tar.gz\", hash = \"sha256:5cddc243c75114ba845f01b1f87aca1572dbf7b6c2d88636ed3e1d2bccd7f1bf\", size = 20873892, upload-time = \"2026-11-15T21:32:28.607Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/20/74/5b99f425938870958d43dc9f7b17c684e793ce47ec46b7885cdc7acea285/numpy-2.5.5-cp312-cp312-macosx_10_13_x86_64.whl\", hash = \"sha256:7da9a248f149cfbb220c6da964a59c8d051d516704f7758acfb81eb382a05d97\", size = 14750374, upload-time = \"2026-11-15T21:30:10.113Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/5c/f4/06db317e93dd6d618786004c1761214b113832bb77294c8513776956702a/numpy-2.5.5-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:b96e9ee49ccbdb5676359f852a4497f7a9c5df6c377d8877f5330d6fd3ff42e4\", size = 10749920, upload-time = \"2026-11-15T21:30:13.092Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/8a/92/6de34324a266b73c04ba977db5864b9016500076b26f09078a565f527d34/numpy-2.5.5-cp312-cp312-macosx_14_0_arm64.whl\", hash = \"sha256:a3856a97e48ed8371c680fb04120b99fbcc29f2076ebe6dc3deb34f77947c5ca\", size = 5513680, upload-time = \"2026-11-15T21:30:15.201Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/1e/a1/6563b74cd67e3873f9897afebb3244529b1494d4c0df30f3201329a7e316/numpy-2.5.5-cp312-cp312-macosx_14_0_x86_64.whl\", hash = \"sha256:f5e8603f0892d1b848e12124863b5b29af72383ee9b25ddc6fe4967d4c1ee6ef\", size = 6797540, upload-time = \"2026-11-15T21:30:17.172Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c2/22/82184e9a5b50a4a298e9f8fe0bd8cfc483672dbfea8a3b57c78e2376b139/numpy-2.5.5-cp312-cp312-manylinux_2_27_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:a0750f2156d53446caca85663d0b65d67214e1664b9050454a731ea1418d176a\", size = 15284117, upload-time = \"2026-11-15T21:30:19.167Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/99/61/522b973ba38987b22a4a71beaed2ea6ac9fd4f687baaa2bc9a45100625e0/numpy-2.5.5-cp312-cp312-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl\", hash = \"sha256:704d819265e5d1064d932968e9ee85fff2103ccc78c05b878c06943ba27b8507\", size = 15720599, upload-time = \"2026-11-15T21:30:21.273Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/25/cd/182cf60bd9c34e617c516f138f2f68988760062fa65fca8fcc97875cf7cf/numpy-2.5.5-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:86868185bf4b6c4e5a8628ac42cfa165cd9530266c731f7dd1d11b4ad7e7cd1c\", size = 16503566, upload-time = \"2026-11-15T21:30:24.023Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f3/57/4fa4723e80be805f68af552731ed483974b2a11e511284a9ef6aafbcb3cf/numpy-2.5.5-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:7fb87c4bcc73850ef433a0c42f096b010d3d3d284e9d00028bb030b43df3d078\", size = 17082560, upload-time = \"2026-11-15T21:30:26.224Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d5/0b/73d2bd5be85d3178a862e8354e2d6441b4040fadf1e7d999e01b0bdfa5c6/numpy-2.5.5-cp312-cp312-win32.whl\", hash = \"sha256:263b2aa236d752b18f90c5107137d24b2e3856d7db37725609f0ab5bcdb58881\", size = 6146378, upload-time = \"2026-11-15T21:30:28.328Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d1/71/b1ce51834c21020d189332979d38ba7350eb6cd7ca8c8ec424a663b0ca6f/numpy-2.5.5-cp312-cp312-win_amd64.whl\", hash = \"sha256:919eb420662b0b4ba34889df503f3d5329775b0c1d5f7e5f5af4fba8315b1e30\", size = 12580189, upload-time = \"2026-11-15T21:30:30.025Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c2/5e/09ae9d0d02fbfe6b160043349bbe73e6bbbbfb2565bb46146dd943687271/numpy-2.5.5-cp312-cp312-win_arm64.whl\", hash = \"sha256:f6622e32cb46c60bee3b2c7dd7f5c22bdc86fcb8630336b4822ec81c3986111a\", size = 10535386, upload-time = \"2026-11-15T21:30:32.112Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"opentelemetry-api\"",
            "version = \"1.46.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/7d/b0/99de1d44362c8cafb4ea383f28274fd5af2c06ca538983c912e1f9a6ec67/opentelemetry_api-1.46.1.tar.gz\", hash = \"sha256:070965952c8c5c5fe4784b19c1a413aaa9d4f9e0651bc3cbac4aa8a74888acd9\", size = 85301, upload-time = \"2026-12-04T21:26:03.53Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/f1/f0/20152aa78eaed1f3546b5ab5694084370244c562f930f74c4ad8a31170dd/opentelemetry_api-1.46.1-py3-none-any.whl\", hash = \"sha256:d1250d198381c8e55dc42239e073a9c413cd4149281419971ab766f9e8e2e4b5\", size = 65371, upload-time = \"2026-12-04T21:25:41.64Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"packaging\"",
            "version = \"26.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/c3/75/ffb1dc0ed12352139fb4ca0e3fde4325a23e3d0f3f40efe89717bc4f557b/packaging-26.4.tar.gz\", hash = \"sha256:c4b671c41ddb9bf26e543c37723610d28fb6bf7affc4da17cf048d419d2c062a\", size = 355877, upload-time = \"2026-11-23T21:44:11.152Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/ba/7b/5504f91c9c2733f693d7759e50ede5d27119d4da7e5836c46d3b5ff81d56/packaging-26.4-py3-none-any.whl\", hash = \"sha256:81383611a09c1bc0b08b76e0fd5829d7c6824c65b27a6aee339da133f4233ea2\", size = 140049, upload-time = \"2026-11-23T21:44:09.531Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pandas\"",
            "version = \"3.1.2\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"numpy\" },",
            "    { name = \"python-dateutil\" },",
            "    { name = \"tzdata\", marker = \"sys_platform == 'emscripten' or sys_platform == 'win32'\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/8e/1c/c72c50f6da0283a55096f004c67ecf8f4523eae4dc97fe2b124332ba58f6/pandas-3.1.2.tar.gz\", hash = \"sha256:66c6613dbc2b5e47c1e716d8b74e78849e19ec8ef61b60d4752e725bf61e758b\", size = 5939817, upload-time = \"2026-11-30T17:15:19.293Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/87/36/68075a97bc4513e73914b4189999c85aa6dec9af4872068e2e5d15db6f66/pandas-3.1.2-cp312-cp312-macosx_10_13_x86_64.whl\", hash = \"sha256:591afc1752e934df6ed12b87df3f5901dff47933df90be4b605617e031f6eff4\", size = 11594295, upload-time = \"2026-11-30T17:12:55.936Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3c/09/de1a750767d6884efb0aabaed17931d547cecb121f09b0a00b2e3250b377/pandas-3.1.2-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:88f565b046befa51b6729a4c1e919302209cf4026ef0414264f01514842b0984\", size = 11177348, upload-time = \"2026-11-30T17:12:58.631Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/99/45/4eb0cdd84c095890624587d3583a18cefc93b4e1703babc2015699dfd739/pandas-3.1.2-cp312-cp312-manylinux_2_24_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:ac731e4a1a9b03a8d155ea65171aa37124345ef16ec8370d751386b1f1e2dd62\", size = 11487273, upload-time = \"2026-11-30T17:13:02.103Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b3/23/bbcf4ce35c6d19c4b124a988bb7826ce524725468c714e2c25509809cecc/pandas-3.1.2-cp312-cp312-manylinux_2_24_x86_64.manylinux_2_28_x86_64.whl\", hash = \"sha256:fd9db4e343bdea7949c1daa8c532839ebf3ab00176b435b51cd8528af1e3d045\", size = 12029019, upload-time = \"2026-11-30T17:13:04.804Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/04/29/7ab020953b001546af726b263752c66179c774d669a03a238d53e8c1161b/pandas-3.1.2-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:b0adace90b89d169d3780425ddd028e6e951d4e684b61178537e59b5d17998e9\", size = 12512700, upload-time = \"2026-11-30T17:13:07.863Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f4/6c/6ea8f3987f86373b59e4a2e1e5096084e7990b3acae1e9d4b1f05d54ad6f/pandas-3.1.2-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:f61403e4430861e9a70f09062721c080076a6d6a8004d2f4a063c07e3edadf6d\", size = 13107314, upload-time = \"2026-11-30T17:13:10.999Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/82/66/4833124c4b62a49127a59c58ac545469b5ed677e2c42872d00f15aba1927/pandas-3.1.2-cp312-cp312-pyemscripten_2024_0_wasm32.whl\", hash = \"sha256:e4c2eac02e69b812e0194fd14896bbc3db6504559c035887fb3444c5169fc8d3\", size = 8097111, upload-time = \"2026-11-30T17:13:13.51Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c4/2f/df6247a8ae7aec2c14fe5adf0e423c0e66f72f9375e93bf96dde7f643699/pandas-3.1.2-cp312-cp312-win_amd64.whl\", hash = \"sha256:32a1b598e148b8c1ea028f3dc1324dd0d8f4d2850e968151638edf6efd31c276\", size = 10679544, upload-time = \"2026-11-30T17:13:15.719Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/90/4e/334f3b8031f75ec56dea863d156619744326e1a2b3e2a9248a3ad6d63a48/pandas-3.1.2-cp312-cp312-win_arm64.whl\", hash = \"sha256:948d13a9a54861004797f0137ef2018df7a0283440e24b5f5ca8429a8b27b811\", size = 10128274, upload-time = \"2026-11-30T17:13:18.411Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pillow\"",
            "version = \"13.0.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/ce/a4/9cc30690a394a8305e8be4c9036aa16d0dfddadd09079860b582f562496d/pillow-13.0.0.tar.gz\", hash = \"sha256:cdcd1ba258178f7356d74170c9a81ba4eab6a5d55748bc402a5a2a6fe6be3510\", size = 47058631, upload-time = \"2026-10-16T22:18:09.718Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/7a/b8/58d79332229482eb0d27c82973850808c19d37e5bdc14443d3417bd373f5/pillow-13.0.0-cp312-cp312-macosx_10_13_x86_64.whl\", hash = \"sha256:67c8d44ad89fa7eb88de5d6ef6199b1e03dd24974f85a67639fc8badb801fe79\", size = 5568643, upload-time = \"2026-10-16T22:15:44.474Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/39/4b/f2ed53d83aa44ac19599ac0a54897f867fafb95f406980d1e24083f8cbe3/pillow-13.0.0-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:fc481f742ccda20e9ed760b8f978dff50f2a4e9bc253ac167fb0a05b0783ef52\", size = 4852329, upload-time = \"2026-10-16T22:15:46.284Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3b/bb/9e30e8ed18c20800ee327a12107d5249ad8dc444867b3adfcc21654e3c71/pillow-13.0.0-cp312-cp312-manylinux_2_27_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:8bf295fe459343bc6093c8e5e0df60bfa189e0fcb775a22e2c2488fdeccc6c0d\", size = 6519309, upload-time = \"2026-10-16T22:15:48.14Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e6/99/fdf65cc539e266ab93546c261bdf98411fe165c6e4e13f9dbf597097192b/pillow-13.0.0-cp312-cp312-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl\", hash = \"sha256:42d63be3af4f9b951b199b0a9d23365d37ab14687e6d77b74940432c8515c4ca\", size = 7144542, upload-time = \"2026-10-16T22:15:50.093Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/26/9b/f38b7c4d8f599537e2d1a6d546cec9beef7536ff8f5c49a3f9c78179d8ac/pillow-13.0.0-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:4bd024d567eca931b668978d672dba914d4b8e2628e2c3073a2ad178de8a2620\", size = 6618042, upload-time = \"2026-10-16T22:15:52.054Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a8/7c/45ee28531f89ee4582967d8a17f7a26d71ca64cd902b93c269590cd60a00/pillow-13.0.0-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:23edf4ec4b6f4f240e8df6e4985e9ee2ced86474632433e55fb1e2548744bf40\", size = 7228137, upload-time = \"2026-10-16T22:15:54.009Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/01/bc/9c2a969cb1b70201d04fa17fd5aedf02a732870b8da86bceaaa30b0ca385/pillow-13.0.0-cp312-cp312-win32.whl\", hash = \"sha256:02464da86f561f410e13b061ec37c3068a9cb557a095494157742d07b3c24a27\", size = 6515423, upload-time = \"2026-10-16T22:15:56.25Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ff/cd/73a79ecdc822076002eb24b5e1e4a530b0bb5310fcb6d239abbec877110b/pillow-13.0.0-cp312-cp312-win_amd64.whl\", hash = \"sha256:ff3fe9eb621fbb9db4c4be33ab946f6bac5f98ab50ca8d3260503653656c961b\", size = 7272166, upload-time = \"2026-10-16T22:15:58.597Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/4a/a3/be5a1236efd085b3984e4305da8f179ae9dab80c991d2ad78f2bd5c4c843/pillow-13.0.0-cp312-cp312-win_arm64.whl\", hash = \"sha256:c3bc8ee0271387e0b1e3ad0ff893645990a656e79bf9c42f4f734a3642b11d51\", size = 2698943, upload-time = \"2026-10-16T22:16:00.637Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/60/da/f6d644e631c5b370c5d0b899f3ccadd2780aab070b29a110527cf4e1fd2c/pillow-13.0.0-pp312-pypy312_pp80-macosx_10_15_x86_64.whl\", hash = \"sha256:8619685cad8efc4c38c66d3b36aad854523297c43d748b3b6f0cc03c90ba3463\", size = 5523188, upload-time = \"2026-10-16T22:17:59.334Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e4/b0/2594f202d743a35d4fe80682bfd96f277e5ca7aecb27cf64ef5bfc1d000b/pillow-13.0.0-pp312-pypy312_pp80-macosx_11_0_arm64.whl\", hash = \"sha256:7e91e97a929232cdb828889ee6ad0e48d7f40f4ec38818f4e4a8968b2b1af22e\", size = 4806808, upload-time = \"2026-10-16T22:18:01.188Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/8e/ed/d504165ef79af6fafe25c76726cf30f544cc236002f7ed054f1d51adc4ff/pillow-13.0.0-pp312-pypy312_pp80-manylinux_2_27_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:93ff9c9c3663ce23aaa5d0b6b6abac55359e2a0c06c7e30f3771829af816be63\", size = 5464358, upload-time = \"2026-10-16T22:18:02.779Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/7b/fe/a10aba5503ca13e9e009b8bd0a1a4ce5584bdce246245fd6f3a83701369c/pillow-13.0.0-pp312-pypy312_pp80-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl\", hash = \"sha256:e65dd6e75de67b2362a4fa3e16aa627595f65054dc4ec73d64680c84d592fa61\", size = 6043514, upload-time = \"2026-10-16T22:18:04.538Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c0/37/66b12dc476041fe523bca29c9d58fbf1ea92a4eaf73acfb9e993948f1191/pillow-13.0.0-pp312-pypy312_pp80-win_amd64.whl\", hash = \"sha256:567f20f1c75897d7663830da6ea8af719e03d712b1d9ee7f813319f9ece42e5a\", size = 7366030, upload-time = \"2026-10-16T22:18:06.638Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pluggy\"",
            "version = \"1.7.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/bf/db/7fc19e6f2dc92a966727031389fc2e08b558f0f25eb7403c1119ad4713cd/pluggy-1.7.0.tar.gz\", hash = \"sha256:d1eaa46ebb595891b860ab086b4d09c8588af65ebd4361b8e8f4bb8920b90ba8\", size = 123304, upload-time = \"2026-10-15T09:50:58.343Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/40/9e/2b38731e0fc536806f16490e1a12d7f0dc2a1235aa8cc07bcc75416a7daa/pluggy-1.7.0-py3-none-any.whl\", hash = \"sha256:7dd7b0d8832ba3cb632c306926ded123429211b83641b35dc5c41ad2d34f9bec\", size = 27082, upload-time = \"2026-10-15T09:50:56.808Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"protobuf\"",
            "version = \"7.36.2\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/d9/89/5b8517baa72f84a67b8a307ba953c91057af618bf40bf676f3c03551f8f0/protobuf-7.36.2.tar.gz\", hash = \"sha256:497d0463ff3316681da6c0b9e8d06cb465d61abce00b613ab42226175644d1bb\", size = 512737, upload-time = \"2026-09-17T20:07:59.326Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/32/72/98342feb672507c8f3a69e34b4fa8961f608edba5c1a48a6f47156d92cb5/protobuf-7.36.2-cp310-abi3-macosx_10_9_universal2.whl\", hash = \"sha256:cbc70b17ee27e28894c7fee8bb04be1abead49e936bc70eb60052531eee2079e\", size = 456039, upload-time = \"2026-09-17T20:07:51.542Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b6/ea/91fdf7c2b8bbd49cde056f00a9df6773532987e1c00fe2830b895af95c7e/protobuf-7.36.2-cp310-abi3-manylinux2014_aarch64.whl\", hash = \"sha256:e11e1f0180583a2af89db6a2ecd9e8dc40aa6d2988ca175bfd0e6d12ea72d74e\", size = 344219, upload-time = \"2026-09-17T20:07:52.914Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/17/ab/5fd5f8ece73fad885c5a09aa849b32d70472f954ba3a92d3bb5974ea953b/protobuf-7.36.2-cp310-abi3-manylinux2014_s390x.whl\", hash = \"sha256:f4fee11ec330d238b34a05c9b675f693c20415d1c5bd7d5320cc2f8a798eb9cf\", size = 357223, upload-time = \"2026-09-17T20:07:53.985Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/db/f3/3996583dd2906297a637af12114deddf7658af6e683fedb83be061983fb5/protobuf-7.36.2-cp310-abi3-manylinux2014_x86_64.whl\", hash = \"sha256:89f23aa53c24553a2416fd4fd1ec06f74fa42b14b546d8883128813f775bbfd2\", size = 343223, upload-time = \"2026-09-17T20:07:54.931Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/fc/1b/dcc64f358fcb51811b58ae40b3d28f820725f116d86487cc20bd4b130701/protobuf-7.36.2-cp310-abi3-win32.whl\", hash = \"sha256:912c1221170e16c08d1f086762f563dd61ff83c18b5fa6652952dfaded66f728\", size = 442998, upload-time = \"2026-09-17T20:07:55.826Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/8a/55/b77bda4e5e5f5971fb51b07663694690e9afdb9402136c16a522bd621cad/protobuf-7.36.2-cp310-abi3-win_amd64.whl\", hash = \"sha256:a300819d441e078a5608c0d3c709796bb548136058fda017ae51d425b44fd353\", size = 456514, upload-time = \"2026-09-17T20:07:57.188Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e4/04/d52c7016b04b6c5108f26691f9d33ec82a9b65d041f1a9c771137693d618/protobuf-7.36.2-py3-none-any.whl\", hash = \"sha256:bdb3a345d48db958e6ce1f18e508beb0cc981d64f24088427549c866cd039f1e\", size = 179806, upload-time = \"2026-09-17T20:07:58.211Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pyarrow\"",
            "version = \"26.0.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/bc/5e/9cb2a56d5e293aab4e2fbecc5b0620d93227d66b8d5a63c554c31e1f80fe/pyarrow-26.0.1.tar.gz\", hash = \"sha256:93affcbd8a343e98dc19e9ec8fe17271ebf8fe98102d8b7454175074409f8b72\", size = 1237985, upload-time = \"2026-11-03T10:54:17.563Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/61/81/dc5814d61f8c956363e81bcaba61b4712a5d227324d40c766b3858160711/pyarrow-26.0.1-cp312-cp312-macosx_12_0_arm64.whl\", hash = \"sha256:217497a51fd41abb74502ba2f4900872e0944c226945c02ee8a1cb4f81df3392\", size = 37290209, upload-time = \"2026-11-03T10:49:25.185Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f7/c8/dcc42b1cceb69ff032fa16430bd82c086b933e35ef05ab521e56313b76be/pyarrow-26.0.1-cp312-cp312-macosx_12_0_x86_64.whl\", hash = \"sha256:a2c5e9cec45b318917b630dc040cf197aef624d94866ab2c8e709708057123d2\", size = 39757493, upload-time = \"2026-11-03T10:49:30.886Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ab/7e/da9831bfcaaa908ae6d5d049c04c2233a5a7e216d6b961e22861056ef3fd/pyarrow-26.0.1-cp312-cp312-manylinux_2_28_aarch64.whl\", hash = \"sha256:6c18167774fb599d42444b7ac558a893d49e750fb14232b538955e6f0d1d51ea\", size = 51818506, upload-time = \"2026-11-03T10:49:37.89Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d3/79/e2fc9b1317b7a21e7bcd57eb035cac3fe72f47af3efe2ec3b4dea9a08a04/pyarrow-26.0.1-cp312-cp312-manylinux_2_28_x86_64.whl\", hash = \"sha256:c718bf97a92a6dea97fd1062c3b9f9e2e83cb9cc926e752289fa4ffff41738f9\", size = 55043763, upload-time = \"2026-11-03T10:49:45.732Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e3/66/dbe72f5fa21a92b645d56410bacac605defe63e5d3e9794b2fd8c7d77030/pyarrow-26.0.1-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:40aea57ab8bd3cf35a11e604cd7d0c7436dc90d1ce9b88b6711ef2f1a232968e\", size = 55438656, upload-time = \"2026-11-03T10:49:53.74Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d1/b1/c91322fc4c1800c1f7dd78f911b1dd74187acaeb246d86478a0f064f6af5/pyarrow-26.0.1-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:73534fbda7f73cab0791b569b93112d4c9e1546cedd0f309d1f69889beb6a08f\", size = 58625736, upload-time = \"2026-11-03T10:50:01.442Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/30/61/d94decccacb4dd40a4ebeed0ff3b2cea8f0b680f50184ea7eb0264db779b/pyarrow-26.0.1-cp312-cp312-win_amd64.whl\", hash = \"sha256:9379f0d1056cad6866c4697aec83a15830202ec7e0bd52f8bd508b316260fa61\", size = 29078866, upload-time = \"2026-11-03T10:50:06.854Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pydantic\"",
            "version = \"2.14.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"annotated-types\" },",
            "    { name = \"pydantic-core\" },",
            "    { name = \"typing-extensions\" },",
            "    { name = \"typing-inspection\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/8e/25/3ec212432a6031b65f043eaca9c820ddf87c0d0aa330023e64f79fcb5db6/pydantic-2.14.4.tar.gz\", hash = \"sha256:7c19f1d46f8accf55a4617a6116e1ade64840870f397b846a2c53fb9019414ba\", size = 927354, upload-time = \"2026-11-19T12:57:39.767Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/8a/8c/824a686c4ba815ddb0722f9e66272088bccd4e1ae1d2f7015375e4a4fc7f/pydantic-2.14.4-py3-none-any.whl\", hash = \"sha256:653a2ad9f6d8858529c77c72717d0ea991d6c6837fe683246b2f4b2bbfc3fadc\", size = 494865, upload-time = \"2026-11-19T12:57:37.688Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pydantic-core\"",
            "version = \"2.50.5\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/fb/63/0ceb815a7762576027ce388544c573d440574f95afb1302a2496b96db548/pydantic_core-2.50.5.tar.gz\", hash = \"sha256:1e740886083ff95530d694e6a3f09ed914bcf92a496d16acd307c6c3484fc36d\", size = 523285, upload-time = \"2026-11-19T12:56:38.067Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/2e/ce/c79f87db419571137da902afa5cb16f7a981943bb9e0a520886fc4ed06e6/pydantic_core-2.50.5-cp312-cp312-macosx_10_12_x86_64.whl\", hash = \"sha256:24d23de96195ff9637e5940a7fbde3bea6a355b26fb5f491737dd803aa5d5a93\", size = 2233897, upload-time = \"2026-11-19T12:54:02.758Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/9f/6f/4e172894c2a4ca3bacd6c5f823ea5576df25eafe7593ffeb3576895b92aa/pydantic_core-2.50.5-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:a9bcf23628860d5a90cacdc188ee3b7d0547a38eb985214f03e7002a6ca0e558\", size = 2111013, upload-time = \"2026-11-19T12:54:04.084Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/08/3f/80d4525a45660f1a8d9ccc33fbd81c5650e62857d75e008c2ac37c1b2717/pydantic_core-2.50.5-cp312-cp312-manylinux1_i686.manylinux_2_5_i686.whl\", hash = \"sha256:30988977d38909df645183a9869a9d12211485639ac4757de18585f0ccb6f3dc\", size = 2262195, upload-time = \"2026-11-19T12:54:05.347Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/5d/55/02aacb1a5294a227e44dfba6ae921d1ffe3fd296fad6caceef3ec685d10f/pydantic_core-2.50.5-cp312-cp312-manylinux2014_aarch64.manylinux_2_17_aarch64.whl\", hash = \"sha256:07a62d44515d674d750cfd86b7ce1dd93111be870f378d7c27b37aeb78d0cb4a\", size = 2131910, upload-time = \"2026-11-19T12:54:06.821Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ed/5e/38190b580e1cd1c9264ccbf3ac6baeedf5b0459887abfdd9a44a0879b4d0/pydantic_core-2.50.5-cp312-cp312-manylinux2014_armv7l.manylinux_2_17_armv7l.whl\", hash = \"sha256:7dfc0431e94659ae8449303ca4fb1588dc1e00282d6636d00d72bb4bd6459b4d\", size = 2198229, upload-time = \"2026-11-19T12:54:08.316Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/9a/ef/467df68c04913f359b8b388def9229c5a3df52aafa20bc185073e6e94d67/pydantic_core-2.50.5-cp312-cp312-manylinux2014_ppc64le.manylinux_2_17_ppc64le.whl\", hash = \"sha256:004c784d4642bd1112a9fa9a022543aa17793fd32004f7e903ee97df2086bad4\", size = 2387400, upload-time = \"2026-11-19T12:54:09.832Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a6/36/d7d90c0180f543904bea4b1c2a2464f3fe638d2fa570e001c391e22ce9d7/pydantic_core-2.50.5-cp312-cp312-manylinux2014_s390x.manylinux_2_17_s390x.whl\", hash = \"sha256:fa66340c6d3e08a276803812e7665312dfc75dd24eedfa8e09f18a0f8e3e0e8f\", size = 2463534, upload-time = \"2026-11-19T12:54:11.406Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/be/5b/897bf2e3cc5f65dc01507d90323c13cab659c0432cc3c70b353e5be40f2f/pydantic_core-2.50.5-cp312-cp312-manylinux2014_x86_64.manylinux_2_17_x86_64.whl\", hash = \"sha256:470bbc2495367f60d3ca849a8039e4c164701d10637e7743f4427d92651bdb6d\", size = 2264846, upload-time = \"2026-11-19T12:54:13.244Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/4a/85/2646b0e6f74805325dc8582fec6b5fecb289cd54515d25213e6c5b5aef1c/pydantic_core-2.50.5-cp312-cp312-manylinux_2_31_riscv64.whl\", hash = \"sha256:43a6eaee9eeac4a54f2ff6567e1b0ec51651b37a40d862cab2e6fd16109e6528\", size = 2264716, upload-time = \"2026-11-19T12:54:14.59Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c2/3d/dc7a1ceb248a04047e744b70b8f0d8b3b64eafdd49005b67c4e8447c1b4c/pydantic_core-2.50.5-cp312-cp312-musllinux_1_1_aarch64.whl\", hash = \"sha256:b66f2434c895652ac21c030d5a3a92c7811f0f9b98af41bf35be899c2d34aa4c\", size = 2303511, upload-time = \"2026-11-19T12:54:16.1Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/de/93/8ab4188a5884e6aa8a632b80dbefc60872b1419ed3f69aeceeaa02907b88/pydantic_core-2.50.5-cp312-cp312-musllinux_1_1_armv7l.whl\", hash = \"sha256:2cb80e0323b31d4669c4d72a466d99c885e13deb06205aa079ea6594e7ad1ef8\", size = 2474575, upload-time = \"2026-11-19T12:54:17.379Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/08/b6/697b1f2af3fc0ea26934dc269458d72ef2340797a9dbe60e79ca36a589f9/pydantic_core-2.50.5-cp312-cp312-musllinux_1_1_x86_64.whl\", hash = \"sha256:3cf575867ecaf89aca440e5a4253d2facf1ca37bab30a4e8c205ec611228126a\", size = 2501161, upload-time = \"2026-11-19T12:54:18.653Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/dc/de/6c5e2096f2f76939f554bdb5ce0892ebaf3aa46e7261815204ae2ec37efe/pydantic_core-2.50.5-cp312-cp312-win32.whl\", hash = \"sha256:57d4350167130c9c136b7efa35e6e7ee9539779698755b01007834d32c7a1f7d\", size = 2125052, upload-time = \"2026-11-19T12:54:19.992Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/65/9d/666343e8bf3c1540f82e3a7bd1d3a844746e6827889c9b0a68561795e933/pydantic_core-2.50.5-cp312-cp312-win_amd64.whl\", hash = \"sha256:baa107902f8e38011a5f79836d905eb6bfaac1d4b0bd09fc86509b711d0b09c8\", size = 2269672, upload-time = \"2026-11-19T12:54:21.23Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/db/16/65761cc402edd31a37cf9e91975ea1b230af89f6baeb33d9ef6f01f9f14b/pydantic_core-2.50.5-cp312-cp312-win_arm64.whl\", hash = \"sha256:2d785ae9ff0ac485567f27f4fc53712268916e04be4a590160e5bf55b096225a\", size = 2171863, upload-time = \"2026-11-19T12:54:22.86Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/28/f0/9d804817a9c0d599c43fbf20cf6e7e8c196c97962f85c4f63a58fe7c227b/pydantic_core-2.50.5-graalpy312-graalpy250_312_native-macosx_10_12_x86_64.whl\", hash = \"sha256:68334f281460fb2a85bbb9e2545438bf2fd2c9a166823a60b84541a3c8f2d2e0\", size = 2216148, upload-time = \"2026-11-19T12:56:12.439Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/27/45/1cba006b06e017732c40960bce5bd7a17ec4fc6f49bea40435517e3124a4/pydantic_core-2.50.5-graalpy312-graalpy250_312_native-macosx_11_0_arm64.whl\", hash = \"sha256:851a78a30265bb203186fd0e19712c1a4431083eb5a1e1715f758a029cd8aa6e\", size = 2053985, upload-time = \"2026-11-19T12:56:13.736Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/87/35/0ce9aae400887cfe1d2699f53542cf5ae25bb8ce6c26a84f1b007f653165/pydantic_core-2.50.5-graalpy312-graalpy250_312_native-manylinux2014_aarch64.manylinux_2_17_aarch64.whl\", hash = \"sha256:47f4d79fe4876feace216a5b2263c40d792476b4a6508c38d66a2facd3f1f4cc\", size = 2125321, upload-time = \"2026-11-19T12:56:14.973Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d4/d1/a720b66b4e13e0b5623370bd71b1e376a193d92e20e7dbef7748678c00df/pydantic_core-2.50.5-graalpy312-graalpy250_312_native-manylinux2014_x86_64.manylinux_2_17_x86_64.whl\", hash = \"sha256:98b92dad690e6578cc0b504eda53d53adaa4f34bd09c97a547a957e419544eb7\", size = 2283625, upload-time = \"2026-11-19T12:56:16.458Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pydeck\"",
            "version = \"0.9.3\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"jinja2\" },",
            "    { name = \"numpy\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/f4/c9/f71032fca47ecc09d30904d9a610234b07139f89eabc2f054b141edcc30f/pydeck-0.9.3.tar.gz\", hash = \"sha256:695775cbfe51f5fdffbd9735ba469987fdc5efc96bc40a0ee4808170509c78b2\", size = 5900912, upload-time = \"2026-07-02T23:27:08.704Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/6f/34/3998411437aff304a9ed4fa37a6fe1ef3132bcd2b5eac59851b80c86123c/pydeck-0.9.3-py2.py3-none-any.whl\", hash = \"sha256:d8a47c11c81fb12d51b1feb42427ff4f0e13cb599e48931021b2cba98b6849a6\", size = 11428091, upload-time = \"2026-07-02T23:27:06.399Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pygments\"",
            "version = \"2.21.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/49/2e/ced460408999b33da6b31b0021b0f37d329e202d4169aeb164493778f25b/pygments-2.21.0.tar.gz\", hash = \"sha256:610ca751c9bc2492b38eb9a38a7fbc93edbbb2d7182edaf34e66ae493dee5c8c\", size = 5005329, upload-time = \"2026-08-17T08:02:48.824Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/71/46/17f022dd3e953bf20a04a028a21ec746d942f8d2af30fa0f124fa0e6a684/pygments-2.21.0-py3-none-any.whl\", hash = \"sha256:2363c69b61c4a97c838da3b130dcd6468f4848992b21a82f2a63ec34377137d9\", size = 1250147, upload-time = \"2026-08-17T08:02:44.912Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"pytest\"",
            "version = \"9.2.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"colorama\", marker = \"sys_platform == 'win32'\" },",
            "    { name = \"iniconfig\" },",
            "    { name = \"packaging\" },",
            "    { name = \"pluggy\" },",
            "    { name = \"pygments\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/79/42/bb4641652e58dedeac2ec51abc1f8cae4fee4ec63899a0999016229a0f2a/pytest-9.2.0.tar.gz\", hash = \"sha256:97c4f3b1f3c7414aa36465e09b8220f1d03627993bd51b1282e193753c80557b\", size = 1797555, upload-time = \"2026-10-27T21:30:20.728Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/51/39/1f5d8c8877a0fa327db959c19341d4be61660de1ab6b7391f9eb805bcd67/pytest-9.2.0-py3-none-any.whl\", hash = \"sha256:07acdcf88ec174f907dc01af70bf52d49b014bbab03faeeade31c96b18c2e588\", size = 411776, upload-time = \"2026-10-27T21:30:19.131Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"python-dateutil\"",
            "version = \"4.0.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"tzdata\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/18/39/b3927f3616f6223832f9b760e4208e8a7c7e1dea2b4d9ad7d32a5d214c3a/python_dateutil-4.0.0.tar.gz\", hash = \"sha256:d7295ff14fdc0f92f662100bfb6c551d160ca090f2939f1ec5b9794265c03f06\", size = 250419, upload-time = \"2026-11-01T07:02:42.426Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/2f/a9/52b89563d154433d79b51ed1eb4842bf7334cb2696891a7fe135618853d7/python_dateutil-4.0.0-py3-none-any.whl\", hash = \"sha256:a5e246f79eb80475e691bf93862cead98decd8a498cf53ba0516fcdc0f50dc1c\", size = 92853, upload-time = \"2026-11-01T07:02:40.797Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"python-multipart\"",
            "version = \"0.0.34\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/7e/c0/c753d487a83d873f6946cee6cbc26cea3fe59a476ad0de99a14938a2fbd8/python_multipart-0.0.34.tar.gz\", hash = \"sha256:b998ae90ca6e1e363261ce2e0e230281b8af53867b757970abd69ee9edcd843a\", size = 52456, upload-time = \"2026-11-16T10:40:38.261Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/f5/0e/090c52b122d8ec5fa37942c1410fea9cf04ce98bca0c84dde7f0aa11594d/python_multipart-0.0.34-py3-none-any.whl\", hash = \"sha256:ebacd224bd686eee2f9aa1066a657affe07435a185834e05e5235e2e59173e91\", size = 32585, upload-time = \"2026-11-16T10:40:37.119Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"referencing\"",
            "version = \"0.37.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"attrs\" },",
            "    { name = \"rpds-py\" },",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/22/f5/df4e9027acead3ecc63e50fe1e36aca1523e1719559c499951bb4b53188f/referencing-0.37.0.tar.gz\", hash = \"sha256:44aefc3142c5b842538163acb373e24cce6632bd54bdb01b21ad5863489f50d8\", size = 78036, upload-time = \"2025-10-13T15:30:48.871Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/2c/58/ca301544e1fa93ed4f80d724bf5b194f6e4b945841c5bfd555878eea9fcb/referencing-0.37.0-py3-none-any.whl\", hash = \"sha256:381329a9f99628c9069361716891d34ad94af76e461dcb0335825aecc7692231\", size = 26766, upload-time = \"2025-10-13T15:30:47.625Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"requests\"",
            "version = \"2.34.2\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"certifi\" },",
            "    { name = \"charset-normalizer\" },",
            "    { name = \"idna\" },",
            "    { name = \"urllib3\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/ac/c3/e2a2b89f2d3e2179abd6d00ebd70bff6273f37fb3e0cc209f48b39d00cbf/requests-2.34.2.tar.gz\", hash = \"sha256:f288924cae4e29463698d6d60bc6a4da69c89185ad1e0bcc4104f584e960b9ed\", size = 142856, upload-time = \"2026-05-14T19:25:27.735Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/a0/f4/c67b0b3f1b9245e8d266f0f112c500d50e5b4e83cb6f3b71b6528104182a/requests-2.34.2-py3-none-any.whl\", hash = \"sha256:2a0d60c172f83ac6ab31e4554906c0f3b3588d37b5cb939b1c061f4907e278e0\", size = 73075, upload-time = \"2026-05-14T19:25:26.443Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"rpds-py\"",
            "version = \"2026.9.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/42/68/3bd46b8a5e01d3c2ebdf9c5e9497912e3fe0cde02bac21a7130ca866e403/rpds_py-2026.9.1.tar.gz\", hash = \"sha256:4793ef7f78268b124b73fa933440f01d258bbae01de9fa53e9080c9ab0425a12\", size = 63948, upload-time = \"2026-10-04T16:32:36.469Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/5d/34/a828586ea3329fbb50895b50e9cf98ca3d924a9f41a0b26d443bff1b3794/rpds_py-2026.9.1-cp312-cp312-macosx_10_12_x86_64.whl\", hash = \"sha256:50906f5aea24b5a865cbd0a589698288631d9f3a54c3a937c83aefa95a0d14af\", size = 346822, upload-time = \"2026-10-04T16:29:16.258Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/90/81/ac6a0d064982251856ce009c9e1dd51a34110b3c055aa7d1aad18b4899a3/rpds_py-2026.9.1-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:e21c1429e205828ea886a2293a4a2c8e01f4c25d9893ca330e97a6cf73f52e7b\", size = 341380, upload-time = \"2026-10-04T16:29:17.706Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/42/ff/bf7d54f362748fd6a49277b9d6531c394074110fedf50ad791ec59133fbb/rpds_py-2026.9.1-cp312-cp312-manylinux_2_17_aarch64.manylinux2014_aarch64.whl\", hash = \"sha256:2693b2728bbcc48d09a981a356954b0c47c53ff25b545856f28a889ea619f69a\", size = 373053, upload-time = \"2026-10-04T16:29:19.063Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/60/de/74b0ccdbbd28687b9b5fdb34c1cabed88352182facaced9d6f5486b8b9ed/rpds_py-2026.9.1-cp312-cp312-manylinux_2_17_armv7l.manylinux2014_armv7l.whl\", hash = \"sha256:8601470267d938bcb7f3ab1a336100af51a4fd5b6ed030ef52461bb3ef5e7e07\", size = 377742, upload-time = \"2026-10-04T16:29:20.543Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c2/6d/b979775a3057b2a5c26d75ecbff60a20a24ef081db6dd76836fca3f20247/rpds_py-2026.9.1-cp312-cp312-manylinux_2_17_ppc64le.manylinux2014_ppc64le.whl\", hash = \"sha256:3890a6aa36e6baa53d5258a2a25d3ef8b37ad165a6ab27a892d7c3e3a432cd69\", size = 487289, upload-time = \"2026-10-04T16:29:21.958Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/1d/5d/7c34734ce3ece943d9d6ee0122a74a21bbc75b47acb5b7053c83f6efb1ed/rpds_py-2026.9.1-cp312-cp312-manylinux_2_17_s390x.manylinux2014_s390x.whl\", hash = \"sha256:6b5b393eda5ea42cca1c1a6665f2a4882b4fd5d1777e41ce0545a107fb008c9d\", size = 390710, upload-time = \"2026-10-04T16:29:23.378Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/1d/6d/b26eb1e75395925b3a142ed351cbed2ec8212f5c9d937aee3df32c701baa/rpds_py-2026.9.1-cp312-cp312-manylinux_2_17_x86_64.manylinux2014_x86_64.whl\", hash = \"sha256:addeda51556dac7c1a2f14cda62db8b621cd12afba3091d03a96c72932387eab\", size = 371261, upload-time = \"2026-10-04T16:29:25.1Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/7c/98/b2fdfe10301a9e27af21e634337fbba7baac0bc17fe44619a17c26bba2cb/rpds_py-2026.9.1-cp312-cp312-manylinux_2_31_riscv64.whl\", hash = \"sha256:d9edf30457d74eebfd76b045535e36f1cd89062566a128a0db2145ca042d787e\", size = 376075, upload-time = \"2026-10-04T16:29:26.748Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c5/b1/c4b8d954e49c3c69cf8063c0c9e0919c99f3d2cecc46311606a1cbe835dc/rpds_py-2026.9.1-cp312-cp312-manylinux_2_5_i686.manylinux1_i686.whl\", hash = \"sha256:815d26356930846a40c7bc1366e7b1b0320ab8a063e66c11298a208bed0fd237\", size = 399358, upload-time = \"2026-10-04T16:29:28.282Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b3/59/9559a7293c97dff0cbb293efffbd36644103883ecc27741af8ef90c84ca8/rpds_py-2026.9.1-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:3b5a6f40f0a1486b4b36c888123afc67acdbd9f33235927acf5ff295429a0ba3\", size = 550267, upload-time = \"2026-10-04T16:29:29.851Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/6c/9d/6dc60e49511de4c8b00e74f9c1d43aed4d27f712cdb1ade92f2c199cbf64/rpds_py-2026.9.1-cp312-cp312-musllinux_1_2_i686.whl\", hash = \"sha256:b5b8b0753718d258fd454283fbd57e14545d3b40583fa672e27cb4f987626bcc\", size = 614018, upload-time = \"2026-10-04T16:29:31.54Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/fb/bc/92a4ecf27301b886232a413360f6b348a81d55ffef654f2ebda5970ebc3d/rpds_py-2026.9.1-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:46d80bc76b51a6c24f9944368c28d38b8bcbcea1da4f2f8d3ebc31a67e8c6ec6\", size = 578509, upload-time = \"2026-10-04T16:29:33.01Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/08/53/efb97f2e6589b7ab8394385a73870e0b2ab2a195281c117b21fd6d7d4855/rpds_py-2026.9.1-cp312-cp312-win32.whl\", hash = \"sha256:befc2d6a953e563f8a7bfd87a42c22ebf8a3e980dcb7b6a4d17b70b0e914e8a3\", size = 205401, upload-time = \"2026-10-04T16:29:34.451Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/1c/84/1700cc748d0eaa747486e4e82882d2575224e6e9a3148df583058850c629/rpds_py-2026.9.1-cp312-cp312-win_amd64.whl\", hash = \"sha256:5ce8943f79c2210f7abcc28e86367b03b28d95027fd01c46d2472373ae70c86f\", size = 222923, upload-time = \"2026-10-04T16:29:35.709Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c3/89/0302215373c2f8b4408b0fdfee955368cc378a98ff59508d47a7e0dc2dbf/rpds_py-2026.9.1-cp312-cp312-win_arm64.whl\", hash = \"sha256:501909f2e4a1e2dee528ef766fe3c469060ebc17e54a8383d404ba07a81a6f02\", size = 218415, upload-time = \"2026-10-04T16:29:37.263Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a3/90/a9ba81408369d34c1aca73319c15adc91ed45c1d21e9e8ee4832ffb7fe0b/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_17_aarch64.manylinux2014_aarch64.whl\", hash = \"sha256:6cdc537c8633d7fd92a82e2e0d2ab74320a3f63d5e59fb9cf08711e08fe151c4\", size = 381109, upload-time = \"2026-10-04T16:32:08.994Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b3/44/5192a0bed94cec86bd2a5e1cc5a1bb8f7eec3aec907eacd2deb13e87e326/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_17_armv7l.manylinux2014_armv7l.whl\", hash = \"sha256:10e208f2425d973938afcd56e28a7c4be32e27b6a60b5d381f49fb9d8acf9759\", size = 388222, upload-time = \"2026-10-04T16:32:11.321Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/92/cd/5356549711448f18b52f7a11ffbe90f1228774996fbf3c6cd1b18d22abaf/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_17_ppc64le.manylinux2014_ppc64le.whl\", hash = \"sha256:6c0dbbcc19735fe5f8b0a54c07659d154a9e69f47e15d0a6ab7299215daf62cb\", size = 500384, upload-time = \"2026-10-04T16:32:13.478Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/7a/88/ddda9d28adfe33119c75b2e733d4ba7e326f41d7e1b1093951771768ca48/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_17_s390x.manylinux2014_s390x.whl\", hash = \"sha256:684fd492fff4fead00587544e059be2bbcb6f93454f21fa2a91b66fc7508be82\", size = 401661, upload-time = \"2026-10-04T16:32:15.653Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/32/c3/bb59ba16a6b4a57995d15b8c04c00f28df3b938c4dcdde48fbe0f73edb0c/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_17_x86_64.manylinux2014_x86_64.whl\", hash = \"sha256:d1028417bb44037eb3069c1009bd7b7277212876cda22fbe565b0bca9fab6d2c\", size = 380748, upload-time = \"2026-10-04T16:32:17.727Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/f5/b8/0580faa1c5a32ddc160130dd7ae54d2d007272a89a40a6b5db3e50f9f585/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_31_riscv64.whl\", hash = \"sha256:492e5e428cbe126221611f47e068f01660352feec4ad18bc0f5ea9b2ae88fb14\", size = 385731, upload-time = \"2026-10-04T16:32:19.855Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/bf/70/f73564642bbe3322c7eeef2c2f258cf040b71c41a430b532e59d04a1b838/rpds_py-2026.9.1-pp312-pypy312_pp73-manylinux_2_5_i686.manylinux1_i686.whl\", hash = \"sha256:88b5268892fde430d5531f95bc560b6efbbd67c929662c586afd729a96e7461c\", size = 412131, upload-time = \"2026-10-04T16:32:22.285Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/8c/5d/17fff2e1f8f68721a2afb5cb48f7e442c751bb6b4883157c5abaf618cd08/rpds_py-2026.9.1-pp312-pypy312_pp73-musllinux_1_2_aarch64.whl\", hash = \"sha256:01445c8d194aa032a08e944f16567672da1c62dbdbefd8b6d0693032e290cf68\", size = 558193, upload-time = \"2026-10-04T16:32:24.4Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2a/d0/869ab6fb08531f97aae4a780b4d61b4190d8aef48fe054ee28bcf7114466/rpds_py-2026.9.1-pp312-pypy312_pp73-musllinux_1_2_i686.whl\", hash = \"sha256:eef6a03b0b6d08d0835ccfa8ec8d1bc70525e3801387567137b50c557695e6da\", size = 622448, upload-time = \"2026-10-04T16:32:26.844Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ba/a5/9672e532fe02cd3b92c78cfd8743abca939d96853006c63835009a1ecb6f/rpds_py-2026.9.1-pp312-pypy312_pp73-musllinux_1_2_x86_64.whl\", hash = \"sha256:6b9bf3135b4ad5981df9a73d71a35272d650a2985ae9c2746357b24d59de2448\", size = 591126, upload-time = \"2026-10-04T16:32:29.274Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/80/ef/3a9f8e4279c7920af561deed4cb7ebebed2794a8f608cf404d5eef14a105/rpds_py-2026.9.1-pp312-pypy312_pp80-macosx_10_12_x86_64.whl\", hash = \"sha256:56c6952a9b15047466d0c2347c446a761d4527f89976156341e68f0ce5cc08b0\", size = 357108, upload-time = \"2026-10-04T16:32:31.641Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b7/55/4b2fa381a583760aea5c92841e4e928a358e1c6511b129219e9c2826a226/rpds_py-2026.9.1-pp312-pypy312_pp80-macosx_11_0_arm64.whl\", hash = \"sha256:b242c27c8f836305a4a72df9cdd564386ac57b807bd252a063223331c9316b37\", size = 346877, upload-time = \"2026-10-04T16:32:34.061Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"starlette\"",
            "version = \"1.10.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"anyio\" },",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/48/bb/3d8757f21e9a53d9035c9eb039a777047139a16bfdbedfc7a58241c3d914/starlette-1.10.0.tar.gz\", hash = \"sha256:b8399098d4c1e3522734f7235dc79b1fc967f96cf139c81e0fa30479e0685f9b\", size = 2734356, upload-time = \"2026-10-24T15:04:12.342Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/88/2e/947cfe02def9371c07cd5bf5b6b61c829e9aecb9904db02a66cfafbc1eec/starlette-1.10.0-py3-none-any.whl\", hash = \"sha256:478c0ab3b4ced6e82719849c118fa406f0278a3499c1a898cd15cd31bdc38ce4\", size = 80571, upload-time = \"2026-10-24T15:04:10.371Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"streamlit\"",
            "version = \"1.68.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"altair\" },",
            "    { name = \"anyio\" },",
            "    { name = \"click\" },",
            "    { name = \"itsdangerous\" },",
            "    { name = \"numpy\" },",
            "    { name = \"packaging\" },",
            "    { name = \"pandas\" },",
            "    { name = \"pillow\" },",
            "    { name = \"protobuf\" },",
            "    { name = \"pyarrow\" },",
            "    { name = \"pydeck\" },",
            "    { name = \"python-multipart\" },",
            "    { name = \"requests\" },",
            "    { name = \"starlette\" },",
            "    { name = \"typing-extensions\" },",
            "    { name = \"uvicorn\" },",
            "    { name = \"watchdog\", marker = \"sys_platform != 'darwin'\" },",
            "    { name = \"websockets\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/5d/22/8cc62ee6acedc71fde1cbfcbfc63af8a56909f0a4e651b2866e242b1a202/streamlit-1.68.0.tar.gz\", hash = \"sha256:c8801d954f35dc7428bfa6caf19f341b90e0646862da6bfd12e94144f0b2ba59\", size = 10856346, upload-time = \"2026-12-01T21:32:25.865Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/d0/65/14b7bc96713115044de2728cc07534365f1eba880de20f6f9fa0f1869110/streamlit-1.68.0-py3-none-any.whl\", hash = \"sha256:b2948b95574fcd2b70471b81d2fbade50ee1a5b56aefb914516940207b775381\", size = 11437170, upload-time = \"2026-12-01T21:32:22.902Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"typing-extensions\"",
            "version = \"4.16.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/f6/cc/6253133b5bb138fc3306cebfbda2c520f545d36b5be2c7255cc528bb45d6/typing_extensions-4.16.0.tar.gz\", hash = \"sha256:dc983d19a509c94dba722ee6abd33940f7c05a89e243c47e907eb4db6f1a43e5\", size = 113555, upload-time = \"2026-07-02T08:40:05.92Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/49/d3/b8441a820a491ddfc024b0b0cf0393375b75ea13866d9c66727e54c2fc80/typing_extensions-4.16.0-py3-none-any.whl\", hash = \"sha256:481caa481374e813c1b176ada14e97f1f67a4539ce9cfeb3f350d78d6370c2e8\", size = 45571, upload-time = \"2026-07-02T08:40:04.659Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"typing-inspection\"",
            "version = \"0.4.5\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"typing-extensions\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/ff/50/0195198eb1d75bab716bb0a813abea4cc394bfa17a92a189f021a34859af/typing_inspection-0.4.5.tar.gz\", hash = \"sha256:7f16c411e7930dc79596d42ab44672a3fe5f60eb34b781a1647e7872363120c7\", size = 81194, upload-time = \"2026-11-04T14:13:23.774Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/de/0c/ea2544850a7c135e15033a5c7a8e7211136184b7ae63e2239d557c2b3019/typing_inspection-0.4.5-py3-none-any.whl\", hash = \"sha256:bc210535442b39e1bf2805e0c7a17dfd6a4ace760c84c7f7d16245d23a6b1c39\", size = 14874, upload-time = \"2026-11-04T14:13:22.616Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"tzdata\"",
            "version = \"2026.6\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/7a/29/6a1391d31cd00ff9e927215a224a880e1e84e826b64ba80a499e51c074d8/tzdata-2026.6.tar.gz\", hash = \"sha256:85d2cd9c09f81f0bb29db27759fc83af4f1e620efb814f8c5bf8b4cc4feece6d\", size = 201017, upload-time = \"2026-10-28T09:57:09.137Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/0a/66/9a06c2227fedfd4919f0eaaa8b94377d9730882a7e4f95823c9a331ab5e1/tzdata-2026.6-py2.py3-none-any.whl\", hash = \"sha256:0a10eec6e13ef16b627fabed9a5f2ba61a62b1c67f327305f4e7e412a70b4aec\", size = 348210, upload-time = \"2026-10-28T09:57:07.276Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"urllib3\"",
            "version = \"2.8.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/e3/05/b17359e1cefb4f909b5e40b1b90a496d987258916dbbf88e842c729f510e/urllib3-2.8.0.tar.gz\", hash = \"sha256:63bf2ead4c879426ebf22ef2a781eeb4aa3b4ae798a0435506f8687fd5bb9b63\", size = 458972, upload-time = \"2026-09-15T19:29:36.253Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/92/9d/c4e665119135114480843e7ab388fa94d8480650450e6f8e26b70d323a4c/urllib3-2.8.0-py3-none-any.whl\", hash = \"sha256:0cf3cae568d36aa9576b28dfb35f11328f1cb974ca7647d9475ebb86c75ac6e3\", size = 135717, upload-time = \"2026-09-15T19:29:34.577Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"uvicorn\"",
            "version = \"0.55.0\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "dependencies = [",
            "    { name = \"click\" },",
            "    { name = \"h11\" },",
            "]",
            "sdist = { url = \"https://files.pythonhosted.org/packages/60/32/ed1b49f4eca183639f1048bc48494c8e24386c865dce1357cd108d5871ea/uvicorn-0.55.0.tar.gz\", hash = \"sha256:b65ae5f0f30cdcbc26a104b93d7d19723aa5f46fec3915a6c247d5795449331c\", size = 114540, upload-time = \"2026-11-28T13:03:51.048Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/d2/05/3f8e143f2180eb21ed5e28b3c319143960c797c68852744c4d9116480928/uvicorn-0.55.0-py3-none-any.whl\", hash = \"sha256:bee604c5af6e15fb0584913c632b222c09db1048c26fc05053203207c4b9e37d\", size = 87457, upload-time = \"2026-11-28T13:03:49.635Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"watchdog\"",
            "version = \"7.1.1\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/33/d3/38e18c9559b96fca53df98979e72cafcd498aba41b57f0830fc31008ffc2/watchdog-7.1.1.tar.gz\", hash = \"sha256:d7dc3bf0c3417c002ee976e958479c54d8ca18cbb3532fadbe69511fa389da15\", size = 256722, upload-time = \"2026-11-21T13:21:10.133Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/2f/8b/4492e6b3021d4f11179544afcfc746c19065c8ce3ffaf4e5753be43719f1/watchdog-7.1.1-py3-none-manylinux2014_aarch64.whl\", hash = \"sha256:6d23d2423ab0043a2aa10a758a848f4d0b36d90d9c774b168d6988c51718ba14\", size = 116070, upload-time = \"2026-11-21T13:20:50.817Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/94/5b/84e4b280f603cc04b69927aa72d35077f59d34b4f13248025a2ae26a0e5b/watchdog-7.1.1-py3-none-manylinux2014_armv7l.whl\", hash = \"sha256:142578ea0aa0b9d607d508b0490d8591ae1b6852de8bd15bc23ee495c50a6a0e\", size = 116069, upload-time = \"2026-11-21T13:20:51.766Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/62/45/f9eabc2b66967a1a2864861f4c1c2666cfe6616db55a738393fa35380b47/watchdog-7.1.1-py3-none-manylinux2014_i686.whl\", hash = \"sha256:9e8f9bd6d83d8231895be3a5bd8e5941520a35d9200444b87c824c54656e6a64\", size = 116071, upload-time = \"2026-11-21T13:20:52.658Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ec/00/b6789733bdd9183b51d55e0bba94c6994c9987cd871673f1a1680444d326/watchdog-7.1.1-py3-none-manylinux2014_ppc64.whl\", hash = \"sha256:48fea86f6656f64276146d256dbed92ed81bfc0b298b45266a633985d860ce0c\", size = 116068, upload-time = \"2026-11-21T13:20:53.921Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/61/d4/cc19a0af97afc5819d6e801f2cf602e99782727c2f76a6ec8123e54b7819/watchdog-7.1.1-py3-none-manylinux2014_ppc64le.whl\", hash = \"sha256:eef947410157eabb213dd987c04b102b2f4769c3e4d86b627d80a2d35ceba224\", size = 116070, upload-time = \"2026-11-21T13:20:54.973Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/a2/44/947083ca5a5f5b3331675e7a2b71c1c67b04987059151d25c435f5d0be8d/watchdog-7.1.1-py3-none-manylinux2014_s390x.whl\", hash = \"sha256:9d1f0fb994d983bee5240fc2ec4bf4d2a7d08e15e3104c6d476cb7ccebf3f6b7\", size = 116070, upload-time = \"2026-11-21T13:20:55.944Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/92/42/5c077602018b6c5a2881d7044170c2bba85c2c69d518c575da4cfe39d8f4/watchdog-7.1.1-py3-none-manylinux2014_x86_64.whl\", hash = \"sha256:3bc20dfaf25567fff733f9108f74fda0a32925975ed9bc07118f153730ae5f6f\", size = 116071, upload-time = \"2026-11-21T13:20:56.837Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/aa/dc/e0c1b7b9f5c90cd8181ebcc40305dce50a3468b9147d43b0292b4a8f80ef/watchdog-7.1.1-py3-none-manylinux_2_17_aarch64.whl\", hash = \"sha256:507ac844f6f9d070e869f0967601c83a962f7ce138c227592bdf6e70e65ce5aa\", size = 116073, upload-time = \"2026-11-21T13:20:58.038Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/56/fb/8005d322c1f5e2343fb606ddd945fb8a2bf815dc62b76132465ceafd515e/watchdog-7.1.1-py3-none-manylinux_2_17_armv7l.whl\", hash = \"sha256:0c08c2a48f97ecd3b6512e826472e04c488e7d5c4dd1189ac2854f98eee24f5a\", size = 116070, upload-time = \"2026-11-21T13:20:59.458Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c9/69/3f84271c0f270da403982c869b0f3e4762301f8646d342734b0551a4062e/watchdog-7.1.1-py3-none-manylinux_2_17_i686.whl\", hash = \"sha256:1f44c085c768470930ebfa31c7159dd506fb11cf1db0761fbf57922f59b528e7\", size = 116071, upload-time = \"2026-11-21T13:21:00.664Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2b/e6/9319ac4b2aa5242bcb5adde55e16107fa01f86befb4eb502b82d9d1a30aa/watchdog-7.1.1-py3-none-manylinux_2_17_ppc64.whl\", hash = \"sha256:3287e8f628a1c333c342898c827aa32554921f031e0d9b1c56122c24ff1cf590\", size = 116070, upload-time = \"2026-11-21T13:21:01.936Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3d/ee/46c6c9ac3c1877f5573ebe4d2f6cee938ae0cc284a7c2305fdd76a35576b/watchdog-7.1.1-py3-none-manylinux_2_17_ppc64le.whl\", hash = \"sha256:f221e03057394041166cf0562d4a7bdc19330a68e3b852f4df208e4889b0e175\", size = 116070, upload-time = \"2026-11-21T13:21:02.92Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2f/f9/0dc040642135ae0e74f25ac72f2a1daad2cbd278729781a90227cdd04954/watchdog-7.1.1-py3-none-manylinux_2_17_s390x.whl\", hash = \"sha256:0a1a1b53d30f158ea85459c7aaa5f746eabe2d4cf6e15273c8a0e9d0bb53157e\", size = 116070, upload-time = \"2026-11-21T13:21:03.914Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2a/71/982ce908118adf7c876b0946099a0cbff5cd4e22cf7ddd96ca22290df632/watchdog-7.1.1-py3-none-manylinux_2_17_x86_64.whl\", hash = \"sha256:32b4c6b7fa0700782756b9faf868071c2a95249bbce48df5c3e0840b98fe8af5\", size = 116071, upload-time = \"2026-11-21T13:21:05.199Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/3c/9e/ac523c07d742bb45b463ef5d90f122a436c071068fabb229337a58bb9b02/watchdog-7.1.1-py3-none-win32.whl\", hash = \"sha256:5e161c1d97c6a9140e6713b75eb5811845998cf8f57e02c23444e6951488524c\", size = 116058, upload-time = \"2026-11-21T13:21:06.285Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/31/57/ff9edd8e7c1b9a0749c5db4dd154667140a3b8414659960fe182d18d6b4e/watchdog-7.1.1-py3-none-win_amd64.whl\", hash = \"sha256:f6e0da274cc1610b37ff7afe0c2a2b454308a0684efea0bfb7bedaa530b08106\", size = 116063, upload-time = \"2026-11-21T13:21:07.254Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/07/af/1022a429f58cd84302a5b9aca7c78e22078867f30eab862eccdcbfd601c5/watchdog-7.1.1-py3-none-win_arm64.whl\", hash = \"sha256:7bc7f4389b1634e874ffd0d6c84c9680c6adbb48c3aece8e087bb25ee9b93f0e\", size = 116062, upload-time = \"2026-11-21T13:21:08.204Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/4d/ff/bd007a0bded2f68bf2f23c28eae1e0567cbd8a2e80ea4f217ebc359ce4d0/watchdog-7.1.1-py3-none-win_ia64.whl\", hash = \"sha256:31a0e81dca2cbe5f1f2d46906277ae3aeb64cf9506d60cf10fa9ad00cbdaa6c8\", size = 116060, upload-time = \"2026-11-21T13:21:09.168Z\" },",
            "]",
            "",
            "[[package]]",
            "name = \"websockets\"",
            "version = \"17.4\"",
            "source = { registry = \"https://pypi.org/simple\" }",
            "sdist = { url = \"https://files.pythonhosted.org/packages/75/79/590c5f0cc7d1661195aeefccb0e342b79f4c77d368d526d028821a390332/websockets-17.4.tar.gz\", hash = \"sha256:09d3939b70df0c8ad2da145ebd50978bccaee1d565e838b0e7921a34d38571eb\", size = 191391, upload-time = \"2026-10-30T15:10:35.873Z\" }",
            "wheels = [",
            "    { url = \"https://files.pythonhosted.org/packages/af/71/b020221345ea6c012dcf7496827a48a744b58696470b2b07fef95a32905a/websockets-17.4-cp312-cp312-macosx_10_13_universal2.whl\", hash = \"sha256:3d512e3a6c528c42ce220ed9c3caff83c6fdcd98a1b98249f08ccfc66ad111b1\", size = 218779, upload-time = \"2026-10-30T15:07:11.522Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/8e/84/1c372ae7c032021a84e5c9e9b76b0dddefb354e9b4af783a97efd4d80ab3/websockets-17.4-cp312-cp312-macosx_10_13_x86_64.whl\", hash = \"sha256:7390e060f830b3d132f484b21ac2783a2d227b682ef62bb8146e1c1b4ca0e45a\", size = 216457, upload-time = \"2026-10-30T15:07:13Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/74/b6/cff249107473f149c6c916a49cba967379fa63b0a7d2dce6896d6848f0a3/websockets-17.4-cp312-cp312-macosx_11_0_arm64.whl\", hash = \"sha256:bcad49104711f88b2b7c3ba166de172857d837248205e541b044a552558fecc3\", size = 216726, upload-time = \"2026-10-30T15:07:14.468Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/77/5d/aff8ecbf1c55c4d96f6dacc46a52102895f58b85bb284c8d325aaf31606a/websockets-17.4-cp312-cp312-manylinux1_i686.manylinux_2_28_i686.manylinux_2_5_i686.whl\", hash = \"sha256:cf99debb17227a50620aee16647bb33a0387f5fa5418d628666c0f05745e0d2a\", size = 226043, upload-time = \"2026-10-30T15:07:15.937Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/cb/18/6229d6583031ca81d092a0cd887a13a57b402fb555acc323d39b45967eb7/websockets-17.4-cp312-cp312-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl\", hash = \"sha256:9ae1429ee9e52b139167ed0169757806a27ed7307e942e8c62037a9184e9843b\", size = 226321, upload-time = \"2026-10-30T15:07:17.563Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b8/61/7aba018fd53873e792a25afe1f4c005518133477b727d7455f2f7550c425/websockets-17.4-cp312-cp312-manylinux2014_aarch64.manylinux_2_17_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:51adfc30f467077293a6695d8149bcef501c0728386f3a491054f835dadb60b2\", size = 227559, upload-time = \"2026-10-30T15:07:18.998Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/fb/66/37b207df9cdacaa017aa4487f3a9f2fcd668f6f7cfbafdac5b95ea258ee0/websockets-17.4-cp312-cp312-manylinux2014_armv7l.manylinux_2_17_armv7l.manylinux_2_31_armv7l.whl\", hash = \"sha256:c564d1e6531611bf87078c28780456ecc75459dcca189629fff2fe7c020d8e67\", size = 230386, upload-time = \"2026-10-30T15:07:20.431Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ad/f6/87507e11fbae53817a435945273953b5b020589e309fac4fd60527ee5999/websockets-17.4-cp312-cp312-manylinux2014_ppc64le.manylinux_2_17_ppc64le.manylinux_2_28_ppc64le.whl\", hash = \"sha256:4c792e6cce24d08f92199d907785c9e64f74c357deeed3dbaf7d699ed5930b64\", size = 228193, upload-time = \"2026-10-30T15:07:22.112Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2f/3d/90a04f0aa989b68fbd2efcd38237420afe2abe5a1cab0b5d7c2aa4f0dbb6/websockets-17.4-cp312-cp312-manylinux2014_s390x.manylinux_2_17_s390x.manylinux_2_28_s390x.whl\", hash = \"sha256:c44776f82b04e623eb9e1b81fcd17ac6e9808ae1ba5cdf8edce1f7c869a95a9b\", size = 226952, upload-time = \"2026-10-30T15:07:23.643Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/ad/3e/50952af22b8e3e2d03f7e83f0e335851c6b484c3fd88586626fb1c2a34b3/websockets-17.4-cp312-cp312-manylinux_2_31_riscv64.manylinux_2_39_riscv64.whl\", hash = \"sha256:4d2636a5b61c69e32db0e74b57073dd4a66f1ad195e9398c5f01bba41090deea\", size = 224183, upload-time = \"2026-10-30T15:07:25.507Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/c4/73/2a4a5d9c6bca1127f24af7bf08f406a69052d7f341bc81f08d9e8eb446b4/websockets-17.4-cp312-cp312-musllinux_1_2_aarch64.whl\", hash = \"sha256:cfbbba4597f19ad717f79fd3f2a67ae7efae647bd6a61e14554e1b5ad242a5bf\", size = 226991, upload-time = \"2026-10-30T15:07:27.355Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/68/de/90d96a579839bfe541ef214315df81d2bd519d952847c303328518ffdd02/websockets-17.4-cp312-cp312-musllinux_1_2_armv7l.whl\", hash = \"sha256:c7b996c02de5e032cb63dc65482b73693b7ecaa586654126be2749ddea239c40\", size = 225600, upload-time = \"2026-10-30T15:07:28.973Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/91/17/12c15ed446d842e40918cd16e79b56ee4422d6fbf210258cb8882f50bbd5/websockets-17.4-cp312-cp312-musllinux_1_2_i686.whl\", hash = \"sha256:a920e99155d75d1b1c08172da8aaa7200e7b30871fb628d1631d7891a333e30e\", size = 226366, upload-time = \"2026-10-30T15:07:30.472Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/9d/73/cb4c927e806a73a0377696e031ef3c0db409028cdb2373f96ee863e8df8e/websockets-17.4-cp312-cp312-musllinux_1_2_ppc64le.whl\", hash = \"sha256:8c00c5c49f80a588a2c4f99d519d2abed4ce26cdca11273041bc8b7e60af60de\", size = 227470, upload-time = \"2026-10-30T15:07:32.122Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/33/b3/e682b3ea069933044f4bf4809eea0cd83e3a5bdbdff601d1777a9ae90795/websockets-17.4-cp312-cp312-musllinux_1_2_riscv64.whl\", hash = \"sha256:52c31d123f5adf14dec694c2a4036bf42c523df7cefc641d31cd05653de56e49\", size = 225026, upload-time = \"2026-10-30T15:07:33.544Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/2d/e9/d039757260705e5a265a31c9fff36b0d4567b842ce2b54e5d14369f200bd/websockets-17.4-cp312-cp312-musllinux_1_2_s390x.whl\", hash = \"sha256:d0acd8191c0e5a61d1c27bfa33b6ec8431982299f5d71c02129aa4f16f182ad0\", size = 226007, upload-time = \"2026-10-30T15:07:34.954Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/db/e7/cb9907fac6f9b28f93beded6efda2953960cd02b633d432acf3451590859/websockets-17.4-cp312-cp312-musllinux_1_2_x86_64.whl\", hash = \"sha256:2a9cb5bbfc33b4ebd3c8d3714d6e09805437f60a14977774e4bd11b5ace46c23\", size = 226286, upload-time = \"2026-10-30T15:07:36.292Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/39/99/85f6f4dd104a5d9a33a1ef272f501d0f2e8527ddf66be1b383d51f90ce56/websockets-17.4-cp312-cp312-win32.whl\", hash = \"sha256:c63c0d7832956d5f3bb77888b93c854569d13f806289ff75c43926d25c6e5fd2\", size = 219256, upload-time = \"2026-10-30T15:07:37.686Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/59/31/d1636ba67ee9232a60033d90483e48686aa3856014e59110f29015f97bd2/websockets-17.4-cp312-cp312-win_amd64.whl\", hash = \"sha256:dde9cd67f18803949ebf96de8aba12b8ec5ee3115e34c75a2db85a3b0a6c20d5\", size = 219561, upload-time = \"2026-10-30T15:07:39.19Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/23/aa/e3859d52188f041a5a05c9f3ac005a9c829723f521f0fe60e2c5f9c93bb9/websockets-17.4-cp312-cp312-win_arm64.whl\", hash = \"sha256:c634053459278cf31fb404ddb5ecd38124e4609e8b609166da621edc2d5796db\", size = 219487, upload-time = \"2026-10-30T15:07:41.161Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/e9/a3/d8fbc72c5c0e78905caf2d6dcf806e532451e3f48e2a09a8ebe1de9ad412/websockets-17.4-pp312-pypy312_pp80-macosx_10_15_x86_64.whl\", hash = \"sha256:c7f66a53e9b7ec831abb15e3d9b6cee8f52d6a24cd0a374786bf46c3ec218bc6\", size = 216397, upload-time = \"2026-10-30T15:10:25.255Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/d3/de/1bf313cd0f4662df4884a7602932cd13347090e59dd6047865eee2bb5aa5/websockets-17.4-pp312-pypy312_pp80-macosx_11_0_arm64.whl\", hash = \"sha256:4fb2db1f649b6464711846b5bb9c1611bd906ce939d9460cbd1fa419552cd6c3\", size = 216664, upload-time = \"2026-10-30T15:10:27.016Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/30/e2/7912bd417511b54907853bd495aef2daee111062dbafd43d133a3f7253a7/websockets-17.4-pp312-pypy312_pp80-manylinux1_i686.manylinux_2_28_i686.manylinux_2_5_i686.whl\", hash = \"sha256:32110d954d9d0e51f36edb0396673bf4d35193a0a80ba7013bf7f7d58a33ca07\", size = 217603, upload-time = \"2026-10-30T15:10:28.475Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/56/6f/2e8d5610f6184a2e1720bf8ce256402ed99ad30ea87c461fba5bc4d651d9/websockets-17.4-pp312-pypy312_pp80-manylinux1_x86_64.manylinux_2_28_x86_64.manylinux_2_5_x86_64.whl\", hash = \"sha256:88ba8a439b2bad97bb69c38db5bf0ec16a061ee834cf0f244089186ee803e899\", size = 217489, upload-time = \"2026-10-30T15:10:29.999Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/29/3a/a05bc57eadcd7e8e072d917888128e6d22e1203984afb21a8da3198982fe/websockets-17.4-pp312-pypy312_pp80-manylinux2014_aarch64.manylinux_2_17_aarch64.manylinux_2_28_aarch64.whl\", hash = \"sha256:868744c68e9342768888c7326604da2228c19bb6946aa46b5f9e1ac32ea8d40b\", size = 218356, upload-time = \"2026-10-30T15:10:31.432Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/b2/49/eed86bfb8863093a82cbaa52c9159be1ce2374d5ace6fe1f8e8031567e7d/websockets-17.4-pp312-pypy312_pp80-win_amd64.whl\", hash = \"sha256:829bcaa90be8737c132d9515d6a466e8528e3b3d050d3f3466f36ea94d3beb48\", size = 306838, upload-time = \"2026-10-30T15:10:32.954Z\" },",
            "    { url = \"https://files.pythonhosted.org/packages/eb/27/9db924cb0dbf22eade78d98fbae77790f9bf6bc729e6ab29aef9d68e4156/websockets-17.4-py3-none-any.whl\", hash = \"sha256:c6bd2c9781915592b209160d0f017d4c7c82ad53075e6b0c24d2a89299e7f9e9\", size = 212900, upload-time = \"2026-10-30T15:10:34.482Z\" },",
            "]"
          ]
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/schemas.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/schemas.py')) { New-Item -ItemType File -Path 'src/my_agent/schemas.py' }",
          "label": "Create src/my_agent/schemas.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 0,
          "text": "from typing import Literal",
          "label": "Write src/my_agent/schemas.py: from typing import Literal"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 1,
          "text": "",
          "label": "Write src/my_agent/schemas.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 2,
          "text": "from pydantic import BaseModel, ConfigDict, Field",
          "label": "Write src/my_agent/schemas.py: from pydantic import BaseModel, ConfigDict, Field"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 3,
          "text": "",
          "label": "Write src/my_agent/schemas.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 4,
          "text": "class AgentRequest(BaseModel):",
          "label": "Write src/my_agent/schemas.py: class AgentRequest(BaseModel):"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 5,
          "text": "    model_config = ConfigDict(str_strip_whitespace=True, extra=\"forbid\")",
          "label": "Write src/my_agent/schemas.py:     model_config = ConfigDict(str_strip_whitespace=True, extra=\"forbid\")"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 6,
          "text": "    question: str = Field(min_length=1, max_length=500)",
          "label": "Write src/my_agent/schemas.py:     question: str = Field(min_length=1, max_length=500)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 7,
          "text": "",
          "label": "Write src/my_agent/schemas.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 8,
          "text": "class AgentResponse(BaseModel):",
          "label": "Write src/my_agent/schemas.py: class AgentResponse(BaseModel):"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 9,
          "text": "    answer: str",
          "label": "Write src/my_agent/schemas.py:     answer: str"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 10,
          "text": "    evidence_id: str | None",
          "label": "Write src/my_agent/schemas.py:     evidence_id: str | None"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/schemas.py",
          "at": 11,
          "text": "    mode: Literal[\"fixture\"] = \"fixture\"",
          "label": "Write src/my_agent/schemas.py:     mode: Literal[\"fixture\"] = \"fixture\""
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/config.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/config.py')) { New-Item -ItemType File -Path 'src/my_agent/config.py' }",
          "label": "Create src/my_agent/config.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 0,
          "text": "import os",
          "label": "Write src/my_agent/config.py: import os"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 1,
          "text": "",
          "label": "Write src/my_agent/config.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 2,
          "text": "from typing import Literal",
          "label": "Write src/my_agent/config.py: from typing import Literal"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 3,
          "text": "from pydantic import BaseModel",
          "label": "Write src/my_agent/config.py: from pydantic import BaseModel"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 4,
          "text": "",
          "label": "Write src/my_agent/config.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 5,
          "text": "class Settings(BaseModel):",
          "label": "Write src/my_agent/config.py: class Settings(BaseModel):"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 6,
          "text": "    mode: Literal[\"fixture\"] = \"fixture\"",
          "label": "Write src/my_agent/config.py:     mode: Literal[\"fixture\"] = \"fixture\""
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 7,
          "text": "",
          "label": "Write src/my_agent/config.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 8,
          "text": "def load_settings() -> Settings:",
          "label": "Write src/my_agent/config.py: def load_settings() -> Settings:"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/config.py",
          "at": 9,
          "text": "    return Settings(mode=os.getenv(\"AGENT_MODE\", \"fixture\"))",
          "label": "Write src/my_agent/config.py:     return Settings(mode=os.getenv(\"AGENT_MODE\", \"fixture\"))"
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/tools.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/tools.py')) { New-Item -ItemType File -Path 'src/my_agent/tools.py' }",
          "label": "Create src/my_agent/tools.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 0,
          "text": "FACTS = {",
          "label": "Write src/my_agent/tools.py: FACTS = {"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 1,
          "text": "    \"what is uv\": (\"uv manages Python environments and dependencies.\", \"fixture-uv\"),",
          "label": "Write src/my_agent/tools.py:     \"what is uv\": (\"uv manages Python environments and dependencies.\", \"fixture-uv\"),"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 2,
          "text": "    \"what is a lockfile\": (\"A lockfile records a resolved dependency set.\", \"fixture-lock\"),",
          "label": "Write src/my_agent/tools.py:     \"what is a lockfile\": (\"A lockfile records a resolved dependency set.\", \"fixture-lock\"),"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 3,
          "text": "}",
          "label": "Write src/my_agent/tools.py: }"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 4,
          "text": "",
          "label": "Write src/my_agent/tools.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 5,
          "text": "def lookup(question: str) -> tuple[str, str] | None:",
          "label": "Write src/my_agent/tools.py: def lookup(question: str) -> tuple[str, str] | None:"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 6,
          "text": "    normalized = question.strip().lower().rstrip(\"?\").strip()",
          "label": "Write src/my_agent/tools.py:     normalized = question.strip().lower().rstrip(\"?\").strip()"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/tools.py",
          "at": 7,
          "text": "    return FACTS.get(normalized)",
          "label": "Write src/my_agent/tools.py:     return FACTS.get(normalized)"
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/prompts.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/prompts.py')) { New-Item -ItemType File -Path 'src/my_agent/prompts.py' }",
          "label": "Create src/my_agent/prompts.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/prompts.py",
          "at": 0,
          "text": "NO_EVIDENCE = \"I do not have fixture evidence for that question.\"",
          "label": "Write src/my_agent/prompts.py: NO_EVIDENCE = \"I do not have fixture evidence for that question.\""
        },
        {
          "kind": "create",
          "file": "agent-template/src/my_agent/agent.py",
          "language": "python",
          "command": "if (-not (Test-Path 'src/my_agent/agent.py')) { New-Item -ItemType File -Path 'src/my_agent/agent.py' }",
          "label": "Create src/my_agent/agent.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 0,
          "text": "from my_agent.config import load_settings",
          "label": "Write src/my_agent/agent.py: from my_agent.config import load_settings"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 1,
          "text": "from my_agent.prompts import NO_EVIDENCE",
          "label": "Write src/my_agent/agent.py: from my_agent.prompts import NO_EVIDENCE"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 2,
          "text": "from my_agent.schemas import AgentRequest, AgentResponse",
          "label": "Write src/my_agent/agent.py: from my_agent.schemas import AgentRequest, AgentResponse"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 3,
          "text": "from my_agent.tools import lookup",
          "label": "Write src/my_agent/agent.py: from my_agent.tools import lookup"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 4,
          "text": "",
          "label": "Write src/my_agent/agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 5,
          "text": "def run_agent(request: AgentRequest) -> AgentResponse:",
          "label": "Write src/my_agent/agent.py: def run_agent(request: AgentRequest) -> AgentResponse:"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 6,
          "text": "    settings = load_settings()",
          "label": "Write src/my_agent/agent.py:     settings = load_settings()"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 7,
          "text": "    result = lookup(request.question)",
          "label": "Write src/my_agent/agent.py:     result = lookup(request.question)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 8,
          "text": "    if result is None:",
          "label": "Write src/my_agent/agent.py:     if result is None:"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 9,
          "text": "        return AgentResponse(answer=NO_EVIDENCE, evidence_id=None, mode=settings.mode)",
          "label": "Write src/my_agent/agent.py:         return AgentResponse(answer=NO_EVIDENCE, evidence_id=None, mode=settings.mode)"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 10,
          "text": "    answer, evidence_id = result",
          "label": "Write src/my_agent/agent.py:     answer, evidence_id = result"
        },
        {
          "kind": "add",
          "file": "agent-template/src/my_agent/agent.py",
          "at": 11,
          "text": "    return AgentResponse(answer=answer, evidence_id=evidence_id, mode=settings.mode)",
          "label": "Write src/my_agent/agent.py:     return AgentResponse(answer=answer, evidence_id=evidence_id, mode=settings.mode)"
        },
        {
          "kind": "create",
          "file": "agent-template/api/main.py",
          "language": "python",
          "command": "if (-not (Test-Path 'api/main.py')) { New-Item -ItemType File -Path 'api/main.py' }",
          "label": "Create api/main.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 0,
          "text": "from fastapi import FastAPI, HTTPException",
          "label": "Write api/main.py: from fastapi import FastAPI, HTTPException"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 1,
          "text": "from pydantic import ValidationError",
          "label": "Write api/main.py: from pydantic import ValidationError"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 2,
          "text": "",
          "label": "Write api/main.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 3,
          "text": "from my_agent.agent import run_agent",
          "label": "Write api/main.py: from my_agent.agent import run_agent"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 4,
          "text": "from my_agent.schemas import AgentRequest, AgentResponse",
          "label": "Write api/main.py: from my_agent.schemas import AgentRequest, AgentResponse"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 5,
          "text": "",
          "label": "Write api/main.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 6,
          "text": "app = FastAPI(title=\"Agent Template\", version=\"0.1.0\")",
          "label": "Write api/main.py: app = FastAPI(title=\"Agent Template\", version=\"0.1.0\")"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 7,
          "text": "",
          "label": "Write api/main.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 8,
          "text": "@app.get(\"/health\")",
          "label": "Write api/main.py: @app.get(\"/health\")"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 9,
          "text": "def health():",
          "label": "Write api/main.py: def health():"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 10,
          "text": "    return {\"status\": \"ok\", \"mode\": \"fixture\"}",
          "label": "Write api/main.py:     return {\"status\": \"ok\", \"mode\": \"fixture\"}"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 11,
          "text": "",
          "label": "Write api/main.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 12,
          "text": "@app.post(\"/ask\", response_model=AgentResponse)",
          "label": "Write api/main.py: @app.post(\"/ask\", response_model=AgentResponse)"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 13,
          "text": "def ask(request: AgentRequest):",
          "label": "Write api/main.py: def ask(request: AgentRequest):"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 14,
          "text": "    try:",
          "label": "Write api/main.py:     try:"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 15,
          "text": "        return run_agent(request)",
          "label": "Write api/main.py:         return run_agent(request)"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 16,
          "text": "    except ValidationError:",
          "label": "Write api/main.py:     except ValidationError:"
        },
        {
          "kind": "add",
          "file": "agent-template/api/main.py",
          "at": 17,
          "text": "        raise HTTPException(status_code=503, detail=\"Fixture configuration unavailable\") from None",
          "label": "Write api/main.py:         raise HTTPException(status_code=503, detail=\"Fixture configuration unavailable\") from None"
        },
        {
          "kind": "create",
          "file": "agent-template/ui/app.py",
          "language": "python",
          "command": "if (-not (Test-Path 'ui/app.py')) { New-Item -ItemType File -Path 'ui/app.py' }",
          "label": "Create ui/app.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 0,
          "text": "import streamlit as st",
          "label": "Write ui/app.py: import streamlit as st"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 1,
          "text": "from pydantic import ValidationError",
          "label": "Write ui/app.py: from pydantic import ValidationError"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 2,
          "text": "",
          "label": "Write ui/app.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 3,
          "text": "from my_agent.agent import run_agent",
          "label": "Write ui/app.py: from my_agent.agent import run_agent"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 4,
          "text": "from my_agent.schemas import AgentRequest",
          "label": "Write ui/app.py: from my_agent.schemas import AgentRequest"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 5,
          "text": "",
          "label": "Write ui/app.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 6,
          "text": "st.title(\"Agent Template\")",
          "label": "Write ui/app.py: st.title(\"Agent Template\")"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 7,
          "text": "st.caption(\"Deterministic fixture — no live LLM requests.\")",
          "label": "Write ui/app.py: st.caption(\"Deterministic fixture — no live LLM requests.\")"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 8,
          "text": "question = st.text_input(\"Question\", max_chars=500)",
          "label": "Write ui/app.py: question = st.text_input(\"Question\", max_chars=500)"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 9,
          "text": "if st.button(\"Ask\"):",
          "label": "Write ui/app.py: if st.button(\"Ask\"):"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 10,
          "text": "    try:",
          "label": "Write ui/app.py:     try:"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 11,
          "text": "        response = run_agent(AgentRequest(question=question))",
          "label": "Write ui/app.py:         response = run_agent(AgentRequest(question=question))"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 12,
          "text": "        st.write(response.answer)",
          "label": "Write ui/app.py:         st.write(response.answer)"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 13,
          "text": "        st.caption(f\"Evidence: {response.evidence_id or 'none'}\")",
          "label": "Write ui/app.py:         st.caption(f\"Evidence: {response.evidence_id or 'none'}\")"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 14,
          "text": "    except ValidationError:",
          "label": "Write ui/app.py:     except ValidationError:"
        },
        {
          "kind": "add",
          "file": "agent-template/ui/app.py",
          "at": 15,
          "text": "        st.error(\"Enter a valid question and check fixture configuration.\")",
          "label": "Write ui/app.py:         st.error(\"Enter a valid question and check fixture configuration.\")"
        },
        {
          "kind": "create",
          "file": "agent-template/evals/dataset.jsonl",
          "language": "json",
          "command": "if (-not (Test-Path 'evals/dataset.jsonl')) { New-Item -ItemType File -Path 'evals/dataset.jsonl' }",
          "label": "Create evals/dataset.jsonl",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/dataset.jsonl",
          "at": 0,
          "text": "{\"id\":\"known-uv\",\"question\":\"What is uv?\",\"expected_answer\":\"uv manages Python environments and dependencies.\",\"expected_evidence\":\"fixture-uv\"}",
          "label": "Write evals/dataset.jsonl: {\"id\":\"known-uv\",\"question\":\"What is uv?\",\"expected_answer\":\"uv manages Python environments and dependencies.\",\"expected_evidence\":\"fixture-uv\"}"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/dataset.jsonl",
          "at": 1,
          "text": "{\"id\":\"known-lock\",\"question\":\"What is a lockfile?\",\"expected_answer\":\"A lockfile records a resolved dependency set.\",\"expected_evidence\":\"fixture-lock\"}",
          "label": "Write evals/dataset.jsonl: {\"id\":\"known-lock\",\"question\":\"What is a lockfile?\",\"expected_answer\":\"A lockfile records a resolved dependency set.\",\"expected_evidence\":\"fixture-lock\"}"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/dataset.jsonl",
          "at": 2,
          "text": "{\"id\":\"normalized\",\"question\":\" WHAT IS UV? \",\"expected_answer\":\"uv manages Python environments and dependencies.\",\"expected_evidence\":\"fixture-uv\"}",
          "label": "Write evals/dataset.jsonl: {\"id\":\"normalized\",\"question\":\" WHAT IS UV? \",\"expected_answer\":\"uv manages Python environments and dependencies.\",\"expected_evidence\":\"fixture-uv\"}"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/dataset.jsonl",
          "at": 3,
          "text": "{\"id\":\"unknown\",\"question\":\"What is the population of Mars?\",\"expected_answer\":\"I do not have fixture evidence for that question.\",\"expected_evidence\":null}",
          "label": "Write evals/dataset.jsonl: {\"id\":\"unknown\",\"question\":\"What is the population of Mars?\",\"expected_answer\":\"I do not have fixture evidence for that question.\",\"expected_evidence\":null}"
        },
        {
          "kind": "create",
          "file": "agent-template/evals/run_evals.py",
          "language": "python",
          "command": "if (-not (Test-Path 'evals/run_evals.py')) { New-Item -ItemType File -Path 'evals/run_evals.py' }",
          "label": "Create evals/run_evals.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 0,
          "text": "import json",
          "label": "Write evals/run_evals.py: import json"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 1,
          "text": "from pathlib import Path",
          "label": "Write evals/run_evals.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 2,
          "text": "",
          "label": "Write evals/run_evals.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 3,
          "text": "from my_agent.agent import run_agent",
          "label": "Write evals/run_evals.py: from my_agent.agent import run_agent"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 4,
          "text": "from my_agent.schemas import AgentRequest",
          "label": "Write evals/run_evals.py: from my_agent.schemas import AgentRequest"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 5,
          "text": "",
          "label": "Write evals/run_evals.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 6,
          "text": "ROOT = Path(__file__).resolve().parent",
          "label": "Write evals/run_evals.py: ROOT = Path(__file__).resolve().parent"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 7,
          "text": "",
          "label": "Write evals/run_evals.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 8,
          "text": "def main() -> int:",
          "label": "Write evals/run_evals.py: def main() -> int:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 9,
          "text": "    dataset = ROOT / \"dataset.jsonl\"",
          "label": "Write evals/run_evals.py:     dataset = ROOT / \"dataset.jsonl\""
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 10,
          "text": "    cases = [json.loads(line) for line in dataset.read_text(encoding=\"utf-8\").splitlines() if line.strip()]",
          "label": "Write evals/run_evals.py:     cases = [json.loads(line) for line in dataset.read_text(encoding=\"utf-8\").splitlines() if line.strip()]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 11,
          "text": "    if not cases:",
          "label": "Write evals/run_evals.py:     if not cases:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 12,
          "text": "        raise ValueError(\"Evaluation dataset is empty\")",
          "label": "Write evals/run_evals.py:         raise ValueError(\"Evaluation dataset is empty\")"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 13,
          "text": "    results = []",
          "label": "Write evals/run_evals.py:     results = []"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 14,
          "text": "    for case in cases:",
          "label": "Write evals/run_evals.py:     for case in cases:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 15,
          "text": "        result = run_agent(AgentRequest(question=case[\"question\"]))",
          "label": "Write evals/run_evals.py:         result = run_agent(AgentRequest(question=case[\"question\"]))"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 16,
          "text": "        answer_ok = result.answer == case[\"expected_answer\"]",
          "label": "Write evals/run_evals.py:         answer_ok = result.answer == case[\"expected_answer\"]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 17,
          "text": "        evidence_ok = result.evidence_id == case[\"expected_evidence\"]",
          "label": "Write evals/run_evals.py:         evidence_ok = result.evidence_id == case[\"expected_evidence\"]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 18,
          "text": "        results.append({\"id\": case[\"id\"], \"answer_ok\": answer_ok, \"evidence_ok\": evidence_ok})",
          "label": "Write evals/run_evals.py:         results.append({\"id\": case[\"id\"], \"answer_ok\": answer_ok, \"evidence_ok\": evidence_ok})"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 19,
          "text": "    passed = sum(r[\"answer_ok\"] and r[\"evidence_ok\"] for r in results)",
          "label": "Write evals/run_evals.py:     passed = sum(r[\"answer_ok\"] and r[\"evidence_ok\"] for r in results)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 20,
          "text": "    report = {\"dataset\": \"dataset.jsonl\", \"mode\": \"fixture\", \"cases\": len(results),",
          "label": "Write evals/run_evals.py:     report = {\"dataset\": \"dataset.jsonl\", \"mode\": \"fixture\", \"cases\": len(results),"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 21,
          "text": "              \"passed\": passed, \"pass_rate\": passed / len(results), \"results\": results}",
          "label": "Write evals/run_evals.py:               \"passed\": passed, \"pass_rate\": passed / len(results), \"results\": results}"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 22,
          "text": "    output = ROOT / \"results\" / \"latest.json\"",
          "label": "Write evals/run_evals.py:     output = ROOT / \"results\" / \"latest.json\""
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 23,
          "text": "    output.parent.mkdir(parents=True, exist_ok=True)",
          "label": "Write evals/run_evals.py:     output.parent.mkdir(parents=True, exist_ok=True)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 24,
          "text": "    output.write_text(json.dumps(report, indent=2) + \"\\n\", encoding=\"utf-8\")",
          "label": "Write evals/run_evals.py:     output.write_text(json.dumps(report, indent=2) + \"\\n\", encoding=\"utf-8\")"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 25,
          "text": "    print(json.dumps(report))",
          "label": "Write evals/run_evals.py:     print(json.dumps(report))"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 26,
          "text": "    return 0 if passed == len(results) else 1",
          "label": "Write evals/run_evals.py:     return 0 if passed == len(results) else 1"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 27,
          "text": "",
          "label": "Write evals/run_evals.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 28,
          "text": "if __name__ == \"__main__\":",
          "label": "Write evals/run_evals.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/run_evals.py",
          "at": 29,
          "text": "    raise SystemExit(main())",
          "label": "Write evals/run_evals.py:     raise SystemExit(main())"
        },
        {
          "kind": "create",
          "file": "agent-template/evals/results/README.md",
          "language": "markdown",
          "command": "if (-not (Test-Path 'evals/results/README.md')) { New-Item -ItemType File -Path 'evals/results/README.md' }",
          "label": "Create evals/results/README.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/results/README.md",
          "at": 0,
          "text": "# Evaluation results",
          "label": "Write evals/results/README.md: # Evaluation results"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/results/README.md",
          "at": 1,
          "text": "Run `uv run --locked python evals/run_evals.py` to create the ignored `latest.json` report.",
          "label": "Write evals/results/README.md: Run `uv run --locked python evals/run_evals.py` to create the ignored `latest.json` report."
        },
        {
          "kind": "add",
          "file": "agent-template/evals/results/README.md",
          "at": 2,
          "text": "Only reviewed, measured reports should be committed. `fixture.json` is the Day 0 deterministic fixture result, not a real-model benchmark.",
          "label": "Write evals/results/README.md: Only reviewed, measured reports should be committed. `fixture.json` is the Day 0 deterministic fixture result, not a real-model benchmark."
        },
        {
          "kind": "create",
          "file": "agent-template/baseline/README.md",
          "language": "markdown",
          "command": "if (-not (Test-Path 'baseline/README.md')) { New-Item -ItemType File -Path 'baseline/README.md' }",
          "label": "Create baseline/README.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/baseline/README.md",
          "at": 0,
          "text": "# Baseline provenance",
          "label": "Write baseline/README.md: # Baseline provenance"
        },
        {
          "kind": "add",
          "file": "agent-template/baseline/README.md",
          "at": 1,
          "text": "Upstream collection: https://github.com/ashishpatel26/500-AI-Agents-Projects",
          "label": "Write baseline/README.md: Upstream collection: https://github.com/ashishpatel26/500-AI-Agents-Projects"
        },
        {
          "kind": "add",
          "file": "agent-template/baseline/README.md",
          "at": 2,
          "text": "Inspected upstream revision: `e48f78ccf182746d4f01e2093fe2ccd884269656`.",
          "label": "Write baseline/README.md: Inspected upstream revision: `e48f78ccf182746d4f01e2093fe2ccd884269656`."
        },
        {
          "kind": "add",
          "file": "agent-template/baseline/README.md",
          "at": 3,
          "text": "No original agent has been selected, executed or scored for this template.",
          "label": "Write baseline/README.md: No original agent has been selected, executed or scored for this template."
        },
        {
          "kind": "add",
          "file": "agent-template/baseline/README.md",
          "at": 4,
          "text": "For a real project record the source path, applicable license, revision, execution command, dataset revision, raw outputs, and measured metrics using the same protocol as the improved agent.",
          "label": "Write baseline/README.md: For a real project record the source path, applicable license, revision, execution command, dataset revision, raw outputs, and measured metrics using the same protocol as the improved agent."
        },
        {
          "kind": "create",
          "file": "agent-template/tests/test_agent.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_agent.py')) { New-Item -ItemType File -Path 'tests/test_agent.py' }",
          "label": "Create tests/test_agent.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 0,
          "text": "import pytest",
          "label": "Write tests/test_agent.py: import pytest"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 1,
          "text": "from pydantic import ValidationError",
          "label": "Write tests/test_agent.py: from pydantic import ValidationError"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 2,
          "text": "",
          "label": "Write tests/test_agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 3,
          "text": "from my_agent.agent import run_agent",
          "label": "Write tests/test_agent.py: from my_agent.agent import run_agent"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 4,
          "text": "from my_agent.schemas import AgentRequest",
          "label": "Write tests/test_agent.py: from my_agent.schemas import AgentRequest"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 5,
          "text": "",
          "label": "Write tests/test_agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 6,
          "text": "def test_known_question(monkeypatch):",
          "label": "Write tests/test_agent.py: def test_known_question(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 7,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")",
          "label": "Write tests/test_agent.py:     monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 8,
          "text": "    response = run_agent(AgentRequest(question=\" What is uv? \"))",
          "label": "Write tests/test_agent.py:     response = run_agent(AgentRequest(question=\" What is uv? \"))"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 9,
          "text": "    assert response.evidence_id == \"fixture-uv\"",
          "label": "Write tests/test_agent.py:     assert response.evidence_id == \"fixture-uv\""
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 10,
          "text": "    assert response.answer == \"uv manages Python environments and dependencies.\"",
          "label": "Write tests/test_agent.py:     assert response.answer == \"uv manages Python environments and dependencies.\""
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 11,
          "text": "",
          "label": "Write tests/test_agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 12,
          "text": "def test_unknown_refuses(monkeypatch):",
          "label": "Write tests/test_agent.py: def test_unknown_refuses(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 13,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")",
          "label": "Write tests/test_agent.py:     monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 14,
          "text": "    response = run_agent(AgentRequest(question=\"Unknown topic\"))",
          "label": "Write tests/test_agent.py:     response = run_agent(AgentRequest(question=\"Unknown topic\"))"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 15,
          "text": "    assert response.evidence_id is None",
          "label": "Write tests/test_agent.py:     assert response.evidence_id is None"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 16,
          "text": "    assert \"do not have fixture evidence\" in response.answer",
          "label": "Write tests/test_agent.py:     assert \"do not have fixture evidence\" in response.answer"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 17,
          "text": "",
          "label": "Write tests/test_agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 18,
          "text": "@pytest.mark.parametrize(\"question\", [\"\", \"   \", \"x\" * 501])",
          "label": "Write tests/test_agent.py: @pytest.mark.parametrize(\"question\", [\"\", \"   \", \"x\" * 501])"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 19,
          "text": "def test_invalid_request(question):",
          "label": "Write tests/test_agent.py: def test_invalid_request(question):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 20,
          "text": "    with pytest.raises(ValidationError):",
          "label": "Write tests/test_agent.py:     with pytest.raises(ValidationError):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 21,
          "text": "        AgentRequest(question=question)",
          "label": "Write tests/test_agent.py:         AgentRequest(question=question)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 22,
          "text": "",
          "label": "Write tests/test_agent.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 23,
          "text": "def test_live_mode_is_not_implemented(monkeypatch):",
          "label": "Write tests/test_agent.py: def test_live_mode_is_not_implemented(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 24,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"live\")",
          "label": "Write tests/test_agent.py:     monkeypatch.setenv(\"AGENT_MODE\", \"live\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 25,
          "text": "    with pytest.raises(ValidationError):",
          "label": "Write tests/test_agent.py:     with pytest.raises(ValidationError):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_agent.py",
          "at": 26,
          "text": "        run_agent(AgentRequest(question=\"What is uv?\"))",
          "label": "Write tests/test_agent.py:         run_agent(AgentRequest(question=\"What is uv?\"))"
        },
        {
          "kind": "create",
          "file": "agent-template/tests/test_api.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_api.py')) { New-Item -ItemType File -Path 'tests/test_api.py' }",
          "label": "Create tests/test_api.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 0,
          "text": "from fastapi.testclient import TestClient",
          "label": "Write tests/test_api.py: from fastapi.testclient import TestClient"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 1,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 2,
          "text": "from api.main import app",
          "label": "Write tests/test_api.py: from api.main import app"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 3,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 4,
          "text": "client = TestClient(app)",
          "label": "Write tests/test_api.py: client = TestClient(app)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 5,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 6,
          "text": "def test_health():",
          "label": "Write tests/test_api.py: def test_health():"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 7,
          "text": "    result = client.get(\"/health\")",
          "label": "Write tests/test_api.py:     result = client.get(\"/health\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 8,
          "text": "    assert result.status_code == 200",
          "label": "Write tests/test_api.py:     assert result.status_code == 200"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 9,
          "text": "    assert result.json() == {\"status\": \"ok\", \"mode\": \"fixture\"}",
          "label": "Write tests/test_api.py:     assert result.json() == {\"status\": \"ok\", \"mode\": \"fixture\"}"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 10,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 11,
          "text": "def test_ask(monkeypatch):",
          "label": "Write tests/test_api.py: def test_ask(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 12,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")",
          "label": "Write tests/test_api.py:     monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 13,
          "text": "    result = client.post(\"/ask\", json={\"question\": \"What is a lockfile?\"})",
          "label": "Write tests/test_api.py:     result = client.post(\"/ask\", json={\"question\": \"What is a lockfile?\"})"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 14,
          "text": "    assert result.status_code == 200",
          "label": "Write tests/test_api.py:     assert result.status_code == 200"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 15,
          "text": "    assert result.json()[\"evidence_id\"] == \"fixture-lock\"",
          "label": "Write tests/test_api.py:     assert result.json()[\"evidence_id\"] == \"fixture-lock\""
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 16,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 17,
          "text": "def test_invalid_request():",
          "label": "Write tests/test_api.py: def test_invalid_request():"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 18,
          "text": "    assert client.post(\"/ask\", json={\"question\": \" \"}).status_code == 422",
          "label": "Write tests/test_api.py:     assert client.post(\"/ask\", json={\"question\": \" \"}).status_code == 422"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 19,
          "text": "",
          "label": "Write tests/test_api.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 20,
          "text": "def test_bad_runtime_settings(monkeypatch):",
          "label": "Write tests/test_api.py: def test_bad_runtime_settings(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 21,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"live\")",
          "label": "Write tests/test_api.py:     monkeypatch.setenv(\"AGENT_MODE\", \"live\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 22,
          "text": "    result = client.post(\"/ask\", json={\"question\": \"What is uv?\"})",
          "label": "Write tests/test_api.py:     result = client.post(\"/ask\", json={\"question\": \"What is uv?\"})"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 23,
          "text": "    assert result.status_code == 503",
          "label": "Write tests/test_api.py:     assert result.status_code == 503"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_api.py",
          "at": 24,
          "text": "    assert result.json() == {\"detail\": \"Fixture configuration unavailable\"}",
          "label": "Write tests/test_api.py:     assert result.json() == {\"detail\": \"Fixture configuration unavailable\"}"
        },
        {
          "kind": "create",
          "file": "agent-template/tests/test_ui.py",
          "language": "python",
          "command": "if (-not (Test-Path 'tests/test_ui.py')) { New-Item -ItemType File -Path 'tests/test_ui.py' }",
          "label": "Create tests/test_ui.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 0,
          "text": "from pathlib import Path",
          "label": "Write tests/test_ui.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 1,
          "text": "",
          "label": "Write tests/test_ui.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 2,
          "text": "from streamlit.testing.v1 import AppTest",
          "label": "Write tests/test_ui.py: from streamlit.testing.v1 import AppTest"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 3,
          "text": "",
          "label": "Write tests/test_ui.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 4,
          "text": "APP = Path(__file__).resolve().parents[1] / 'ui' / 'app.py'",
          "label": "Write tests/test_ui.py: APP = Path(__file__).resolve().parents[1] / 'ui' / 'app.py'"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 5,
          "text": "",
          "label": "Write tests/test_ui.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 6,
          "text": "def test_ui_question(monkeypatch):",
          "label": "Write tests/test_ui.py: def test_ui_question(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 7,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")",
          "label": "Write tests/test_ui.py:     monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 8,
          "text": "    app = AppTest.from_file(str(APP)).run()",
          "label": "Write tests/test_ui.py:     app = AppTest.from_file(str(APP)).run()"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 9,
          "text": "    app.text_input[0].input(\"What is uv?\")",
          "label": "Write tests/test_ui.py:     app.text_input[0].input(\"What is uv?\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 10,
          "text": "    app.button[0].click().run()",
          "label": "Write tests/test_ui.py:     app.button[0].click().run()"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 11,
          "text": "    assert not app.exception",
          "label": "Write tests/test_ui.py:     assert not app.exception"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 12,
          "text": "    assert any(\"uv manages Python\" in item.value for item in app.markdown)",
          "label": "Write tests/test_ui.py:     assert any(\"uv manages Python\" in item.value for item in app.markdown)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 13,
          "text": "    assert any(\"fixture-uv\" in item.value for item in app.caption)",
          "label": "Write tests/test_ui.py:     assert any(\"fixture-uv\" in item.value for item in app.caption)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 14,
          "text": "",
          "label": "Write tests/test_ui.py: "
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 15,
          "text": "def test_ui_invalid_question(monkeypatch):",
          "label": "Write tests/test_ui.py: def test_ui_invalid_question(monkeypatch):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 16,
          "text": "    monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")",
          "label": "Write tests/test_ui.py:     monkeypatch.setenv(\"AGENT_MODE\", \"fixture\")"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 17,
          "text": "    app = AppTest.from_file(str(APP)).run()",
          "label": "Write tests/test_ui.py:     app = AppTest.from_file(str(APP)).run()"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 18,
          "text": "    app.button[0].click().run()",
          "label": "Write tests/test_ui.py:     app.button[0].click().run()"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 19,
          "text": "    assert not app.exception",
          "label": "Write tests/test_ui.py:     assert not app.exception"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_ui.py",
          "at": 20,
          "text": "    assert any(\"Enter a valid question\" in item.value for item in app.error)",
          "label": "Write tests/test_ui.py:     assert any(\"Enter a valid question\" in item.value for item in app.error)"
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked; uv lock --check",
          "label": "Synchronize and validate the independent template",
          "output": "Observed: locked dependencies and editable package synchronized; lock valid."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Run the new template's test suite",
          "output": "Observed: 12 passed, 1 warning (Starlette TestClient httpx deprecation)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python evals/run_evals.py",
          "label": "Execute the fixture evaluation dataset",
          "output": "Observed: 4 cases, 4 passed, pass_rate=1.0; all answer and evidence checks true."
        },
        {
          "kind": "create",
          "file": "agent-template/evals/results/fixture.json",
          "language": "json",
          "command": "Copy-Item evals/results/latest.json evals/results/fixture.json",
          "label": "Capture the reviewed measured fixture report",
          "output": "Observed: 4/4 synthetic cases passed; reviewed report saved as fixture.json.",
          "generatedLines": [
            "{",
            "  \"dataset\": \"dataset.jsonl\",",
            "  \"mode\": \"fixture\",",
            "  \"cases\": 4,",
            "  \"passed\": 4,",
            "  \"pass_rate\": 1.0,",
            "  \"results\": [",
            "    {",
            "      \"id\": \"known-uv\",",
            "      \"answer_ok\": true,",
            "      \"evidence_ok\": true",
            "    },",
            "    {",
            "      \"id\": \"known-lock\",",
            "      \"answer_ok\": true,",
            "      \"evidence_ok\": true",
            "    },",
            "    {",
            "      \"id\": \"normalized\",",
            "      \"answer_ok\": true,",
            "      \"evidence_ok\": true",
            "    },",
            "    {",
            "      \"id\": \"unknown\",",
            "      \"answer_ok\": true,",
            "      \"evidence_ok\": true",
            "    }",
            "  ]",
            "}"
          ]
        },
        {
          "kind": "create",
          "file": "agent-template/.dockerignore",
          "language": "text",
          "command": "if (-not (Test-Path '.dockerignore')) { New-Item -ItemType File -Path '.dockerignore' }",
          "label": "Create .dockerignore",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 0,
          "text": "**",
          "label": "Write .dockerignore: **"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 1,
          "text": "!Dockerfile",
          "label": "Write .dockerignore: !Dockerfile"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 2,
          "text": "!.dockerignore",
          "label": "Write .dockerignore: !.dockerignore"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 3,
          "text": "!pyproject.toml",
          "label": "Write .dockerignore: !pyproject.toml"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 4,
          "text": "!uv.lock",
          "label": "Write .dockerignore: !uv.lock"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 5,
          "text": "!.python-version",
          "label": "Write .dockerignore: !.python-version"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 6,
          "text": "!src/",
          "label": "Write .dockerignore: !src/"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 7,
          "text": "!src/my_agent/",
          "label": "Write .dockerignore: !src/my_agent/"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 8,
          "text": "!src/my_agent/*.py",
          "label": "Write .dockerignore: !src/my_agent/*.py"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 9,
          "text": "!api/",
          "label": "Write .dockerignore: !api/"
        },
        {
          "kind": "add",
          "file": "agent-template/.dockerignore",
          "at": 10,
          "text": "!api/main.py",
          "label": "Write .dockerignore: !api/main.py"
        },
        {
          "kind": "create",
          "file": "agent-template/Dockerfile",
          "language": "dockerfile",
          "command": "if (-not (Test-Path 'Dockerfile')) { New-Item -ItemType File -Path 'Dockerfile' }",
          "label": "Create Dockerfile",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 0,
          "text": "FROM python:3.12-slim",
          "label": "Write Dockerfile: FROM python:3.12-slim"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 1,
          "text": "COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/",
          "label": "Write Dockerfile: COPY --from=ghcr.io/astral-sh/uv:0.13.9 /uv /uvx /bin/"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 2,
          "text": "WORKDIR /app",
          "label": "Write Dockerfile: WORKDIR /app"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 3,
          "text": "ENV UV_PYTHON_DOWNLOADS=never UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1",
          "label": "Write Dockerfile: ENV UV_PYTHON_DOWNLOADS=never UV_LINK_MODE=copy PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 4,
          "text": "COPY pyproject.toml uv.lock .python-version ./",
          "label": "Write Dockerfile: COPY pyproject.toml uv.lock .python-version ./"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 5,
          "text": "RUN uv sync --locked --no-dev --no-install-project --no-cache",
          "label": "Write Dockerfile: RUN uv sync --locked --no-dev --no-install-project --no-cache"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 6,
          "text": "COPY src ./src",
          "label": "Write Dockerfile: COPY src ./src"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 7,
          "text": "COPY api/main.py ./api/main.py",
          "label": "Write Dockerfile: COPY api/main.py ./api/main.py"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 8,
          "text": "RUN uv sync --locked --no-dev --no-cache",
          "label": "Write Dockerfile: RUN uv sync --locked --no-dev --no-cache"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 9,
          "text": "RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser",
          "label": "Write Dockerfile: RUN groupadd --gid 10001 appuser && useradd --uid 10001 --gid 10001 --create-home appuser"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 10,
          "text": "USER 10001:10001",
          "label": "Write Dockerfile: USER 10001:10001"
        },
        {
          "kind": "add",
          "file": "agent-template/Dockerfile",
          "at": 11,
          "text": "CMD [\"/app/.venv/bin/python\", \"-m\", \"uvicorn\", \"api.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
          "label": "Write Dockerfile: CMD [\"/app/.venv/bin/python\", \"-m\", \"uvicorn\", \"api.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]"
        },
        {
          "kind": "create",
          "file": "agent-template/docker-compose.yml",
          "language": "yaml",
          "command": "if (-not (Test-Path 'docker-compose.yml')) { New-Item -ItemType File -Path 'docker-compose.yml' }",
          "label": "Create docker-compose.yml",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 0,
          "text": "services:",
          "label": "Write docker-compose.yml: services:"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 1,
          "text": "  api:",
          "label": "Write docker-compose.yml:   api:"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 2,
          "text": "    build:",
          "label": "Write docker-compose.yml:     build:"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 3,
          "text": "      context: .",
          "label": "Write docker-compose.yml:       context: ."
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 4,
          "text": "      dockerfile: Dockerfile",
          "label": "Write docker-compose.yml:       dockerfile: Dockerfile"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 5,
          "text": "    image: gradstudio-agent-template:day0",
          "label": "Write docker-compose.yml:     image: gradstudio-agent-template:day0"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 6,
          "text": "    ports:",
          "label": "Write docker-compose.yml:     ports:"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 7,
          "text": "      - \"127.0.0.1:8000:8000\"",
          "label": "Write docker-compose.yml:       - \"127.0.0.1:8000:8000\""
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 8,
          "text": "    read_only: true",
          "label": "Write docker-compose.yml:     read_only: true"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 9,
          "text": "    cap_drop:",
          "label": "Write docker-compose.yml:     cap_drop:"
        },
        {
          "kind": "add",
          "file": "agent-template/docker-compose.yml",
          "at": 10,
          "text": "      - ALL",
          "label": "Write docker-compose.yml:       - ALL"
        },
        {
          "kind": "create",
          "file": "agent-template/docs/architecture.md",
          "language": "markdown",
          "command": "if (-not (Test-Path 'docs/architecture.md')) { New-Item -ItemType File -Path 'docs/architecture.md' }",
          "label": "Create docs/architecture.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 0,
          "text": "# Architecture",
          "label": "Write docs/architecture.md: # Architecture"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 1,
          "text": "```mermaid",
          "label": "Write docs/architecture.md: ```mermaid"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 2,
          "text": "flowchart TD",
          "label": "Write docs/architecture.md: flowchart TD"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 3,
          "text": "  API[FastAPI] --> Core[Shared agent core]",
          "label": "Write docs/architecture.md:   API[FastAPI] --> Core[Shared agent core]"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 4,
          "text": "  UI[Streamlit] --> Core",
          "label": "Write docs/architecture.md:   UI[Streamlit] --> Core"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 5,
          "text": "  Evals[Evaluation runner] --> Core",
          "label": "Write docs/architecture.md:   Evals[Evaluation runner] --> Core"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 6,
          "text": "  Core --> Tool[Deterministic lookup]",
          "label": "Write docs/architecture.md:   Core --> Tool[Deterministic lookup]"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 7,
          "text": "  Tool --> Response[Typed response]",
          "label": "Write docs/architecture.md:   Tool --> Response[Typed response]"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 8,
          "text": "```",
          "label": "Write docs/architecture.md: ```"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/architecture.md",
          "at": 9,
          "text": "The package owns decisions and the typed contract. Adapters handle I/O. The fixture has no LLM, vector database, credentials or external network requests.",
          "label": "Write docs/architecture.md: The package owns decisions and the typed contract. Adapters handle I/O. The fixture has no LLM, vector database, credentials or external network requests."
        },
        {
          "kind": "create",
          "file": "agent-template/README.md",
          "language": "markdown",
          "command": "if (-not (Test-Path 'README.md')) { New-Item -ItemType File -Path 'README.md' }",
          "label": "Create README.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 0,
          "text": "# Agent Template — Day 0",
          "label": "Write README.md: # Agent Template — Day 0"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 1,
          "text": "A reusable, deterministic agent foundation with one typed core, a FastAPI API, a Streamlit demo and reproducible evaluations.",
          "label": "Write README.md: A reusable, deterministic agent foundation with one typed core, a FastAPI API, a Streamlit demo and reproducible evaluations."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 2,
          "text": "## Results",
          "label": "Write README.md: ## Results"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 3,
          "text": "| Metric | Fixture result | Original agent baseline |",
          "label": "Write README.md: | Metric | Fixture result | Original agent baseline |"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 4,
          "text": "|---|---:|---|",
          "label": "Write README.md: |---|---:|---|"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 5,
          "text": "| Exact answer + evidence contract | 4 / 4 (100%) | Not run |",
          "label": "Write README.md: | Exact answer + evidence contract | 4 / 4 (100%) | Not run |"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 6,
          "text": "| Scope | Four synthetic fixture cases | Not selected |",
          "label": "Write README.md: | Scope | Four synthetic fixture cases | Not selected |"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 7,
          "text": "See [the measured fixture report](evals/results/fixture.json).",
          "label": "Write README.md: See [the measured fixture report](evals/results/fixture.json)."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 8,
          "text": "## Run locally",
          "label": "Write README.md: ## Run locally"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 9,
          "text": "Install uv, then run `uv python install 3.12` and `uv sync --locked`.",
          "label": "Write README.md: Install uv, then run `uv python install 3.12` and `uv sync --locked`."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 10,
          "text": "- API: `uv run --locked uvicorn api.main:app --host 127.0.0.1 --port 8000` (open `/docs`).",
          "label": "Write README.md: - API: `uv run --locked uvicorn api.main:app --host 127.0.0.1 --port 8000` (open `/docs`)."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 11,
          "text": "- UI: `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`",
          "label": "Write README.md: - UI: `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 12,
          "text": "- Tests: `uv run --locked python -m pytest -q`",
          "label": "Write README.md: - Tests: `uv run --locked python -m pytest -q`"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 13,
          "text": "- Evals: `uv run --locked python evals/run_evals.py`",
          "label": "Write README.md: - Evals: `uv run --locked python evals/run_evals.py`"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 14,
          "text": "- Container (conditional): `docker compose build` then `docker compose up api`.",
          "label": "Write README.md: - Container (conditional): `docker compose build` then `docker compose up api`."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 15,
          "text": "Ask `What is uv?` or `What is a lockfile?`; unknown questions should return no fixture evidence.",
          "label": "Write README.md: Ask `What is uv?` or `What is a lockfile?`; unknown questions should return no fixture evidence."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 16,
          "text": "## Architecture and design decisions",
          "label": "Write README.md: ## Architecture and design decisions"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 17,
          "text": "See [architecture](docs/architecture.md). The core is packaged under `src/my_agent`; API, UI and evals share it. A fixture is used instead of live inference so initial verification is deterministic and credential-free.",
          "label": "Write README.md: See [architecture](docs/architecture.md). The core is packaged under `src/my_agent`; API, UI and evals share it. A fixture is used instead of live inference so initial verification is deterministic and credential-free."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 18,
          "text": "## Limitations and next steps",
          "label": "Write README.md: ## Limitations and next steps"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 19,
          "text": "This is not a production or model-quality benchmark. The fixture has only two curated facts; Docker execution was not verified. Real agent baselines, traces, screenshots and resume metrics require later measured work.",
          "label": "Write README.md: This is not a production or model-quality benchmark. The fixture has only two curated facts; Docker execution was not verified. Real agent baselines, traces, screenshots and resume metrics require later measured work."
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 20,
          "text": "## Credits",
          "label": "Write README.md: ## Credits"
        },
        {
          "kind": "add",
          "file": "agent-template/README.md",
          "at": 21,
          "text": "Reference collection: https://github.com/ashishpatel26/500-AI-Agents-Projects — see [baseline provenance](baseline/README.md).",
          "label": "Write README.md: Reference collection: https://github.com/ashishpatel26/500-AI-Agents-Projects — see [baseline provenance](baseline/README.md)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q; uv run --locked python evals/run_evals.py",
          "label": "Re-run acceptance checks before the first commit",
          "output": "Observed: locked dependency check passed; 12 tests passed (1 dependency deprecation warning); 4/4 fixture cases passed. Separate live local HTTP smoke: /health and /ask returned valid fixture responses."
        },
        {
          "kind": "terminal",
          "command": "docker compose config; docker compose build",
          "label": "Conditionally validate and build the container on a Docker-capable workstation",
          "output": "(Docker unavailable in authoring; actual build not verified.)"
        },
        {
          "kind": "terminal",
          "command": "git init -b main; git status --short --untracked-files=all",
          "label": "Initialize an independent template repository",
          "output": "Observed: initialized an empty independent Git repository on main."
        },
        {
          "kind": "terminal",
          "command": "git add -- .python-version .gitignore .env.example pyproject.toml uv.lock src api ui evals tests baseline docs Dockerfile .dockerignore docker-compose.yml README.md",
          "label": "Stage the explicit reviewed template paths",
          "output": "Observed: 26 files staged; ignored latest evaluation report and private environment files excluded."
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --name-only; git diff --cached --check",
          "label": "Review the staged file scope and whitespace",
          "output": "Observed: 26 intended tracked files; git diff --cached --check passed."
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Build reusable agent project foundation\"",
          "label": "Commit the reusable foundation",
          "output": "Observed: [main (root-commit) 5b1a651] Build reusable agent project foundation; 26 files changed."
        },
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Verify repository status and prepare the final standards phase",
          "output": "Observed: ## main (clean); 5b1a651 Build reusable agent project foundation."
        }
      ]
    },
    {
      "id": 10,
      "title": "Engineering & Portfolio Standards",
      "actions": [
        {
          "kind": "terminal",
          "command": "git status -sb; git log -1 --oneline",
          "label": "Review the independent template from Phase 9",
          "output": "Observed: clean main; 5b1a651 Build reusable agent project foundation."
        },
        {
          "kind": "terminal",
          "command": "uv lock --check; uv run --locked python -m pytest -q",
          "label": "Recheck the dependency contract and original regression suite",
          "output": "Observed: lock resolved 49 packages; 12 passed, one Starlette TestClient/httpx deprecation warning."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python evals/run_evals.py",
          "label": "Regenerate the evaluation report",
          "output": "Observed: four synthetic cases, 4 passed; pass_rate=1.0."
        },
        {
          "kind": "terminal",
          "command": "Get-Content evals/results/fixture.json; Get-Content evals/results/latest.json",
          "label": "Compare the committed report with the new run",
          "output": "Observed: latest.json matched fixture.json byte for byte."
        },
        {
          "kind": "create",
          "file": "agent-template/evals/report.py",
          "language": "python",
          "command": "New-Item -ItemType File -Path 'evals/report.py'",
          "label": "Create report.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 0,
          "text": "import hashlib",
          "label": "Write report.py: import hashlib"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 1,
          "text": "import json",
          "label": "Write report.py: import json"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 2,
          "text": "from pathlib import Path",
          "label": "Write report.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 3,
          "text": "ROOT = Path(__file__).resolve().parent",
          "label": "Write report.py: ROOT = Path(__file__).resolve().parent"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 4,
          "text": "def summarize(dataset: Path, report: Path) -> str:",
          "label": "Write report.py: def summarize(dataset: Path, report: Path) -> str:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 5,
          "text": "    raw = dataset.read_bytes()",
          "label": "Write report.py: raw = dataset.read_bytes()"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 6,
          "text": "    cases = [json.loads(line) for line in raw.splitlines() if line.strip()]",
          "label": "Write report.py: cases = [json.loads(line) for line in raw.splitlines() if line.strip()]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 7,
          "text": "    ids = [case['id'] for case in cases]",
          "label": "Write report.py: ids = [case['id'] for case in cases]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 8,
          "text": "    if not ids or len(set(ids)) != len(ids):",
          "label": "Write report.py: if not ids or len(set(ids)) != len(ids):"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 9,
          "text": "        raise ValueError('Dataset must contain nonempty, unique case IDs')",
          "label": "Write report.py: raise ValueError('Dataset must contain nonempty, unique case IDs')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 10,
          "text": "    data = json.loads(report.read_text(encoding='utf-8'))",
          "label": "Write report.py: data = json.loads(report.read_text(encoding='utf-8'))"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 11,
          "text": "    rows = data['results']",
          "label": "Write report.py: rows = data['results']"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 12,
          "text": "    if data['dataset'] != dataset.name or data['mode'] != 'fixture':",
          "label": "Write report.py: if data['dataset'] != dataset.name or data['mode'] != 'fixture':"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 13,
          "text": "        raise ValueError('Report is not for this fixture dataset')",
          "label": "Write report.py: raise ValueError('Report is not for this fixture dataset')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 14,
          "text": "    if [row['id'] for row in rows] != ids:",
          "label": "Write report.py: if [row['id'] for row in rows] != ids:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 15,
          "text": "        raise ValueError('Report case IDs do not match the dataset in order')",
          "label": "Write report.py: raise ValueError('Report case IDs do not match the dataset in order')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 16,
          "text": "    if any(type(row[key]) is not bool for row in rows for key in ('answer_ok', 'evidence_ok')):",
          "label": "Write report.py: if any(type(row[key]) is not bool for row in rows for key in ('answer_ok', 'evidence_ok')):"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 17,
          "text": "        raise ValueError('Grades must be JSON booleans')",
          "label": "Write report.py: raise ValueError('Grades must be JSON booleans')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 18,
          "text": "    total = len(ids)",
          "label": "Write report.py: total = len(ids)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 19,
          "text": "    answer = sum(row['answer_ok'] for row in rows)",
          "label": "Write report.py: answer = sum(row['answer_ok'] for row in rows)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 20,
          "text": "    evidence = sum(row['evidence_ok'] for row in rows)",
          "label": "Write report.py: evidence = sum(row['evidence_ok'] for row in rows)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 21,
          "text": "    joint = sum(row['answer_ok'] and row['evidence_ok'] for row in rows)",
          "label": "Write report.py: joint = sum(row['answer_ok'] and row['evidence_ok'] for row in rows)"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 22,
          "text": "    if (data['cases'], data['passed'], data['pass_rate']) != (total, joint, joint / total):",
          "label": "Write report.py: if (data['cases'], data['passed'], data['pass_rate']) != (total, joint, joint / total):"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 23,
          "text": "        raise ValueError('Report totals disagree with case grades')",
          "label": "Write report.py: raise ValueError('Report totals disagree with case grades')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 24,
          "text": "    fingerprint = hashlib.sha256(raw).hexdigest()",
          "label": "Write report.py: fingerprint = hashlib.sha256(raw).hexdigest()"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 25,
          "text": "    metrics = [('Exact answer', answer), ('Evidence contract', evidence), ('Joint contract', joint)]",
          "label": "Write report.py: metrics = [('Exact answer', answer), ('Evidence contract', evidence), ('Joint contract', joint)]"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 26,
          "text": "    lines = ['# Measured fixture results', '', '| Metric | Template | Original baseline |',",
          "label": "Write report.py: lines = ['# Measured fixture results', '', '| Metric | Template | Original baseline |',"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 27,
          "text": "             '|---|---:|---|']",
          "label": "Write report.py: '|---|---:|---|']"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 28,
          "text": "    for name, count in metrics:",
          "label": "Write report.py: for name, count in metrics:"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 29,
          "text": "        lines.append(f'| {name} | {count}/{total} ({100 * count / total:.1f}%) | Not run |')",
          "label": "Write report.py: lines.append(f'| {name} | {count}/{total} ({100 * count / total:.1f}%) | Not run |')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 30,
          "text": "    lines += ['', f'Dataset SHA-256: `{fingerprint}`', '',",
          "label": "Write report.py: lines += ['', f'Dataset SHA-256: `{fingerprint}`', '',"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 31,
          "text": "              'Scope: four synthetic fixture cases; no model-quality or before/after claim.',",
          "label": "Write report.py: 'Scope: four synthetic fixture cases; no model-quality or before/after claim.',"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 32,
          "text": "              'Source: `evals/dataset.jsonl` and `evals/results/fixture.json`.']",
          "label": "Write report.py: 'Source: `evals/dataset.jsonl` and `evals/results/fixture.json`.']"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 33,
          "text": "    return '\\n'.join(lines) + '\\n'",
          "label": "Write report.py: return '\\n'.join(lines) + '\\n'"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 34,
          "text": "if __name__ == '__main__':",
          "label": "Write report.py: if __name__ == '__main__':"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 35,
          "text": "    text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results' / 'fixture.json')",
          "label": "Write report.py: text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results' / 'fixture.json')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 36,
          "text": "    (ROOT.parent / 'results.md').write_text(text, encoding='utf-8')",
          "label": "Write report.py: (ROOT.parent / 'results.md').write_text(text, encoding='utf-8')"
        },
        {
          "kind": "add",
          "file": "agent-template/evals/report.py",
          "at": 37,
          "text": "    print(text, end='')",
          "label": "Write report.py: print(text, end='')"
        },
        {
          "kind": "create",
          "file": "agent-template/tests/test_report.py",
          "language": "python",
          "command": "New-Item -ItemType File -Path 'tests/test_report.py'",
          "label": "Create test_report.py",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 0,
          "text": "import json",
          "label": "Write test_report.py: import json"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 1,
          "text": "from pathlib import Path",
          "label": "Write test_report.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 2,
          "text": "import pytest",
          "label": "Write test_report.py: import pytest"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 3,
          "text": "from evals.report import summarize",
          "label": "Write test_report.py: from evals.report import summarize"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 4,
          "text": "ROOT = Path(__file__).resolve().parents[1] / 'evals'",
          "label": "Write test_report.py: ROOT = Path(__file__).resolve().parents[1] / 'evals'"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 5,
          "text": "def test_report_uses_measured_counts():",
          "label": "Write test_report.py: def test_report_uses_measured_counts():"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 6,
          "text": "    text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results/fixture.json')",
          "label": "Write test_report.py: text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results/fixture.json')"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 7,
          "text": "    assert text.count('4/4 (100.0%)') == 3",
          "label": "Write test_report.py: assert text.count('4/4 (100.0%)') == 3"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 8,
          "text": "    assert text.count('Not run') == 3",
          "label": "Write test_report.py: assert text.count('Not run') == 3"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 9,
          "text": "@pytest.mark.parametrize('change', ['missing_case', 'string_grade', 'wrong_total'])",
          "label": "Write test_report.py: @pytest.mark.parametrize('change', ['missing_case', 'string_grade', 'wrong_total'])"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 10,
          "text": "def test_invalid_evidence_is_rejected(tmp_path, change):",
          "label": "Write test_report.py: def test_invalid_evidence_is_rejected(tmp_path, change):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 11,
          "text": "    data = json.loads((ROOT / 'results/fixture.json').read_text(encoding='utf-8'))",
          "label": "Write test_report.py: data = json.loads((ROOT / 'results/fixture.json').read_text(encoding='utf-8'))"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 12,
          "text": "    if change == 'missing_case':",
          "label": "Write test_report.py: if change == 'missing_case':"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 13,
          "text": "        data['results'].pop()",
          "label": "Write test_report.py: data['results'].pop()"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 14,
          "text": "    elif change == 'string_grade':",
          "label": "Write test_report.py: elif change == 'string_grade':"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 15,
          "text": "        data['results'][0]['answer_ok'] = 'false'",
          "label": "Write test_report.py: data['results'][0]['answer_ok'] = 'false'"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 16,
          "text": "    else:",
          "label": "Write test_report.py: else:"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 17,
          "text": "        data['passed'] = 99",
          "label": "Write test_report.py: data['passed'] = 99"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 18,
          "text": "    path = tmp_path / 'bad.json'",
          "label": "Write test_report.py: path = tmp_path / 'bad.json'"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 19,
          "text": "    path.write_text(json.dumps(data), encoding='utf-8')",
          "label": "Write test_report.py: path.write_text(json.dumps(data), encoding='utf-8')"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 20,
          "text": "    with pytest.raises(ValueError):",
          "label": "Write test_report.py: with pytest.raises(ValueError):"
        },
        {
          "kind": "add",
          "file": "agent-template/tests/test_report.py",
          "at": 21,
          "text": "        summarize(ROOT / 'dataset.jsonl', path)",
          "label": "Write test_report.py: summarize(ROOT / 'dataset.jsonl', path)"
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python -m pytest -q",
          "label": "Test the reporting layer alongside the original agent",
          "output": "Observed: 16 passed, 1 warning (Starlette TestClient/httpx deprecation)."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked python evals/report.py",
          "label": "Generate the measured results document",
          "output": "# Measured fixture results\n\n| Metric | Template | Original baseline |\n|---|---:|---|\n| Exact answer | 4/4 (100.0%) | Not run |\n| Evidence contract | 4/4 (100.0%) | Not run |\n| Joint contract | 4/4 (100.0%) | Not run |\n\nDataset SHA-256: `3a6fbb08d8462406e5879cf38d101017dbd72f13ca063c0822168cf08465f388`\n\nScope: four synthetic fixture cases; no model-quality or before/after claim.\nSource: `evals/dataset.jsonl` and `evals/results/fixture.json`."
        },
        {
          "kind": "create",
          "file": "agent-template/results.md",
          "language": "markdown",
          "command": "Get-Content results.md",
          "label": "Capture the generated results document",
          "output": "Observed: generated results.md from the four reviewed case records.",
          "generatedLines": [
            "# Measured fixture results",
            "",
            "| Metric | Template | Original baseline |",
            "|---|---:|---|",
            "| Exact answer | 4/4 (100.0%) | Not run |",
            "| Evidence contract | 4/4 (100.0%) | Not run |",
            "| Joint contract | 4/4 (100.0%) | Not run |",
            "",
            "Dataset SHA-256: `3a6fbb08d8462406e5879cf38d101017dbd72f13ca063c0822168cf08465f388`",
            "",
            "Scope: four synthetic fixture cases; no model-quality or before/after claim.",
            "Source: `evals/dataset.jsonl` and `evals/results/fixture.json`."
          ]
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Retire superseded README line"
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Retire superseded README line"
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Retire superseded README line"
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Retire superseded README line"
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 3,
          "label": "Retire superseded README line"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 3,
          "text": "| Metric | Template | Original agent baseline |",
          "label": "Update README: | Metric | Template | Original agent baseline |"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 4,
          "text": "|---|---:|---|",
          "label": "Update README: |---|---:|---|"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 5,
          "text": "| Exact answer | 4/4 (100.0%) | Not run |",
          "label": "Update README: | Exact answer | 4/4 (100.0%) | Not run |"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 6,
          "text": "| Evidence contract | 4/4 (100.0%) | Not run |",
          "label": "Update README: | Evidence contract | 4/4 (100.0%) | Not run |"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 7,
          "text": "| Joint contract | 4/4 (100.0%) | Not run |",
          "label": "Update README: | Joint contract | 4/4 (100.0%) | Not run |"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 8,
          "text": "Four synthetic cases, not a model-quality benchmark. See [results.md](results.md) and [raw evaluation evidence](evals/results/fixture.json).",
          "label": "Update README: Four synthetic cases, not a model-quality benchmark. See [results.md](results.md) and [raw evaluatio"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 9,
          "text": "## Demo",
          "label": "Extend README: ## Demo"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 10,
          "text": "Run the UI and ask a known question, then an unknown one. Follow the [60–90 second demo script](docs/demo.md). No recorded video or hosted trace is claimed yet.",
          "label": "Extend README: Run the UI and ask a known question, then an unknown one. Follow the [60–90 second demo script](docs/demo"
        },
        {
          "kind": "strike",
          "file": "agent-template/README.md",
          "at": 12,
          "label": "Mark superseded README line"
        },
        {
          "kind": "remove",
          "file": "agent-template/README.md",
          "at": 12,
          "label": "Retire superseded README line"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 12,
          "text": "After cloning this project, enter its root, install uv if needed, then run `uv python install 3.12` and `uv sync --locked`.",
          "label": "Update README: After cloning this project, enter its root, install uv if needed, then run `uv python install 3.12` "
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 13,
          "text": "Copy `.env.example` to `.env` only when a future integration needs local configuration; the fixture requires no keys. Never commit the private file.",
          "label": "Update README: Copy `.env.example` to `.env` only when a future integration needs local configuration; the fixture "
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 18,
          "text": "- Report: `uv run --locked python evals/report.py` (regenerates reviewed `results.md`).",
          "label": "Extend README: - Report: `uv run --locked python evals/report.py` (regenerates reviewed `results.md`)."
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 23,
          "text": "- Shared typed core instead of duplicated API/UI logic: one contract to test and change.",
          "label": "Extend README: - Shared typed core instead of duplicated API/UI logic: one contract to test and change."
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 24,
          "text": "- Fixture instead of live LLM in the starter: deterministic, inexpensive tests; real model behavior must be evaluated later.",
          "label": "Extend README: - Fixture instead of live LLM in the starter: deterministic, inexpensive tests; real model behavior must "
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 25,
          "text": "- Lockfile instead of unconstrained installs: reproducible resolution, with dependency updates reviewed deliberately.",
          "label": "Extend README: - Lockfile instead of unconstrained installs: reproducible resolution, with dependency updates reviewed d"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 26,
          "text": "- Separate raw evaluation evidence and generated metrics: avoid hand-entered percentages and unmeasured baseline claims.",
          "label": "Extend README: - Separate raw evaluation evidence and generated metrics: avoid hand-entered percentages and unmeasured b"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 27,
          "text": "## Evaluation",
          "label": "Extend README: ## Evaluation"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 28,
          "text": "The four cases cover two known questions, normalized input and one unknown question. Exact answer and evidence ID are graded independently; a joint pass requires both.",
          "label": "Extend README: The four cases cover two known questions, normalized input and one unknown question. Exact answer and evi"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 29,
          "text": "No original agent was selected or run for this generic template. Compare a real baseline and improved agent only on the same held-out cases, grader, configuration and measurement conditions.",
          "label": "Extend README: No original agent was selected or run for this generic template. Compare a real baseline and improved age"
        },
        {
          "kind": "insert",
          "file": "agent-template/README.md",
          "at": 30,
          "text": "See the [project standard](docs/project-standard.md) and [portfolio/interview guide](docs/portfolio.md) for adapting the measurement process to later projects.",
          "label": "Extend README: See the [project standard](docs/project-standard.md) and [portfolio/interview guide](docs/portfolio.md) f"
        },
        {
          "kind": "create",
          "file": "agent-template/docs/project-standard.md",
          "language": "markdown",
          "command": "New-Item -ItemType File -Path 'docs/project-standard.md'",
          "label": "Create project-standard.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 0,
          "text": "# Project delivery standard",
          "label": "Write project-standard.md: # Project delivery standard"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 1,
          "text": "## 1. Scope before implementation",
          "label": "Write project-standard.md: ## 1. Scope before implementation"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 2,
          "text": "- State the user problem, acceptance criteria, non-goals and failure modes.",
          "label": "Write project-standard.md: - State the user problem, acceptance criteria, non-goals and failure modes."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 3,
          "text": "- Identify the source agent, repository URL, exact revision, license and required resources.",
          "label": "Write project-standard.md: - Identify the source agent, repository URL, exact revision, license and required resources."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 4,
          "text": "## 2. Repository and reproducibility",
          "label": "Write project-standard.md: ## 2. Repository and reproducibility"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 5,
          "text": "- Create one independent repository; use Python 3.12 and `uv init` / `uv add` or adapt the starter.",
          "label": "Write project-standard.md: - Create one independent repository; use Python 3.12 and `uv init` / `uv add` or adapt the starter."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 6,
          "text": "- Commit `pyproject.toml`, `uv.lock`, `.python-version` and `.env.example`; exclude private credentials, caches and `.venv`.",
          "label": "Write project-standard.md: - Commit `pyproject.toml`, `uv.lock`, `.python-version` and `.env.example`; exclude private credentials, "
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 7,
          "text": "- Keep `src/`, `api/` (when needed), `ui/`, `evals/`, `tests/`, `baseline/` and `docs/` separate.",
          "label": "Write project-standard.md: - Keep `src/`, `api/` (when needed), `ui/`, `evals/`, `tests/`, `baseline/` and `docs/` separate."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 8,
          "text": "## 3. Baseline and evaluation design",
          "label": "Write project-standard.md: ## 3. Baseline and evaluation design"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 9,
          "text": "- Run the original agent at its pinned revision when permitted; store reviewed output and provenance in `baseline/`.",
          "label": "Write project-standard.md: - Run the original agent at its pinned revision when permitted; store reviewed output and provenance in `"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 10,
          "text": "- Freeze representative cases and grading rules before comparing; include edge cases, refusal, retrieval or tool-error cases as appropriate.",
          "label": "Write project-standard.md: - Freeze representative cases and grading rules before comparing; include edge cases, refusal, retrieval "
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 11,
          "text": "- Record model ID, prompts, parameters, dataset hash, grader version, retrieval/tool versions, run date and cost assumptions.",
          "label": "Write project-standard.md: - Record model ID, prompts, parameters, dataset hash, grader version, retrieval/tool versions, run date a"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 12,
          "text": "- Hold out a test set; do not tune on it. Use a development set or explicitly report exploratory measurements.",
          "label": "Write project-standard.md: - Hold out a test set; do not tune on it. Use a development set or explicitly report exploratory measurem"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 13,
          "text": "## 4. Report outcomes",
          "label": "Write project-standard.md: ## 4. Report outcomes"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 14,
          "text": "- Choose 3–5 relevant metrics, e.g. answer success, grounded citation rate, tool-call accuracy, p95 latency or cost per task.",
          "label": "Write project-standard.md: - Choose 3–5 relevant metrics, e.g. answer success, grounded citation rate, tool-call accuracy, p95 laten"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 15,
          "text": "- Report denominator and units, sampling protocol, run conditions, failure cases and missing data.",
          "label": "Write project-standard.md: - Report denominator and units, sampling protocol, run conditions, failure cases and missing data."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 16,
          "text": "- Apply the same case set and graders to both agents. If conditions differ, disclose the mismatch instead of calculating improvement.",
          "label": "Write project-standard.md: - Apply the same case set and graders to both agents. If conditions differ, disclose the mismatch instead"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 17,
          "text": "- Preserve raw outputs and reviewed metrics; `results.md` is the source of README and resume numbers.",
          "label": "Write project-standard.md: - Preserve raw outputs and reviewed metrics; `results.md` is the source of README and resume numbers."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 18,
          "text": "## 5. Test and observe",
          "label": "Write project-standard.md: ## 5. Test and observe"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 19,
          "text": "- Unit-test tools, typed schemas, guardrails and graders; test integrations with offline fixtures or controlled fakes before live calls.",
          "label": "Write project-standard.md: - Unit-test tools, typed schemas, guardrails and graders; test integrations with offline fixtures or cont"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 20,
          "text": "- Make live tests opt-in and bounded. Store no credentials or sensitive input in logs, traces or screenshots.",
          "label": "Write project-standard.md: - Make live tests opt-in and bounded. Store no credentials or sensitive input in logs, traces or screensh"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 21,
          "text": "- Review failure categories and fix a demonstrated failure; rerun tests and evals.",
          "label": "Write project-standard.md: - Review failure categories and fix a demonstrated failure; rerun tests and evals."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 22,
          "text": "## 6. Release gate",
          "label": "Write project-standard.md: ## 6. Release gate"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 23,
          "text": "- In a clean clone, run `uv sync --locked`, the test suite, evaluation runner and project startup command.",
          "label": "Write project-standard.md: - In a clean clone, run `uv sync --locked`, the test suite, evaluation runner and project startup command"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 24,
          "text": "- Verify container and deployment only when required and available; label pending checks instead of implying success.",
          "label": "Write project-standard.md: - Verify container and deployment only when required and available; label pending checks instead of imply"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 25,
          "text": "- Review git status, staged diff, secrets and licenses. Commit the exact evidence used in the README.",
          "label": "Write project-standard.md: - Review git status, staged diff, secrets and licenses. Commit the exact evidence used in the README."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/project-standard.md",
          "at": 26,
          "text": "- Publish the repository only after reviewing public content; choose appropriate profile links and a concise project title.",
          "label": "Write project-standard.md: - Publish the repository only after reviewing public content; choose appropriate profile links and a conc"
        },
        {
          "kind": "create",
          "file": "agent-template/docs/demo.md",
          "language": "markdown",
          "command": "New-Item -ItemType File -Path 'docs/demo.md'",
          "label": "Create demo.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 0,
          "text": "# Demo recording plan (60–90 seconds)",
          "label": "Write demo.md: # Demo recording plan (60–90 seconds)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 1,
          "text": "## Before recording",
          "label": "Write demo.md: ## Before recording"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 2,
          "text": "- Run `uv sync --locked`, `uv run --locked python -m pytest -q` and `uv run --locked python evals/report.py`.",
          "label": "Write demo.md: - Run `uv sync --locked`, `uv run --locked python -m pytest -q` and `uv run --locked python evals/report."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 3,
          "text": "- Start `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`.",
          "label": "Write demo.md: - Start `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 4,
          "text": "- Open the UI and keep `results.md` and a clean terminal ready. Hide any keys or unrelated personal data.",
          "label": "Write demo.md: - Open the UI and keep `results.md` and a clean terminal ready. Hide any keys or unrelated personal data."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 5,
          "text": "## Suggested sequence",
          "label": "Write demo.md: ## Suggested sequence"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 6,
          "text": "| Time | Show | Explain |",
          "label": "Write demo.md: | Time | Show | Explain |"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 7,
          "text": "|---|---|---|",
          "label": "Write demo.md: |---|---|---|"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 8,
          "text": "| 0–10 s | Title and problem | One core agent shared by API and UI. |",
          "label": "Write demo.md: | 0–10 s | Title and problem | One core agent shared by API and UI. |"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 9,
          "text": "| 10–30 s | Ask `What is uv?` | Show the exact fixture answer and evidence ID. |",
          "label": "Write demo.md: | 10–30 s | Ask `What is uv?` | Show the exact fixture answer and evidence ID. |"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 10,
          "text": "| 30–45 s | Ask `What is the population of Mars?` | Unknown input returns no evidence, not a fabricated citation. |",
          "label": "Write demo.md: | 30–45 s | Ask `What is the population of Mars?` | Unknown input returns no evidence, not a fabricated c"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 11,
          "text": "| 45–65 s | Open `results.md` | Four synthetic cases; all three measured contracts 4/4. |",
          "label": "Write demo.md: | 45–65 s | Open `results.md` | Four synthetic cases; all three measured contracts 4/4. |"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 12,
          "text": "| 65–85 s | Show architecture and limitations | No live model or baseline; explain what Day 1 adds. |",
          "label": "Write demo.md: | 65–85 s | Show architecture and limitations | No live model or baseline; explain what Day 1 adds. |"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 13,
          "text": "## After recording",
          "label": "Write demo.md: ## After recording"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 14,
          "text": "- Review the recording for private data, broken links and mismatched metrics; add the actual GIF/video path to the README only after it exists.",
          "label": "Write demo.md: - Review the recording for private data, broken links and mismatched metrics; add the actual GIF/video pa"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/demo.md",
          "at": 15,
          "text": "- For later live projects, use a sanitized trace showing the real tool path or decision flow; never substitute a synthetic trace without labeling it.",
          "label": "Write demo.md: - For later live projects, use a sanitized trace showing the real tool path or decision flow; never subst"
        },
        {
          "kind": "create",
          "file": "agent-template/docs/portfolio.md",
          "language": "markdown",
          "command": "New-Item -ItemType File -Path 'docs/portfolio.md'",
          "label": "Create portfolio.md",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 0,
          "text": "# Portfolio and interview method",
          "label": "Write portfolio.md: # Portfolio and interview method"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 1,
          "text": "## Resume: Google XYZ formula",
          "label": "Write portfolio.md: ## Resume: Google XYZ formula"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 2,
          "text": "Accomplished [X] as measured by [Y], by doing [Z].",
          "label": "Write portfolio.md: Accomplished [X] as measured by [Y], by doing [Z]."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 3,
          "text": "- X describes the outcome; Y is a measured result from `results.md`; Z is the technical decision or implementation that caused it.",
          "label": "Write portfolio.md: - X describes the outcome; Y is a measured result from `results.md`; Z is the technical decision or imple"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 4,
          "text": "- Replace bracketed targets only with observed numbers; avoid a percentage improvement until both baseline and after results are comparable.",
          "label": "Write portfolio.md: - Replace bracketed targets only with observed numbers; avoid a percentage improvement until both baselin"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 5,
          "text": "### Practice bullet (Day 0 fixture)",
          "label": "Write portfolio.md: ### Practice bullet (Day 0 fixture)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 6,
          "text": "Validated a reusable Python agent contract across 4/4 synthetic cases by sharing typed logic between FastAPI and Streamlit and generating audited answer/evidence results.",
          "label": "Write portfolio.md: Validated a reusable Python agent contract across 4/4 synthetic cases by sharing typed logic between Fast"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 7,
          "text": "Impact: one tested core reduces duplicated application behavior; no production, model-quality or numerical improvement claim is supported.",
          "label": "Write portfolio.md: Impact: one tested core reduces duplicated application behavior; no production, model-quality or numerica"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 8,
          "text": "## Choose projects for the role",
          "label": "Write portfolio.md: ## Choose projects for the role"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 9,
          "text": "- RAG / retrieval: consider Days 2, 3 and 10 if their completed work is relevant.",
          "label": "Write portfolio.md: - RAG / retrieval: consider Days 2, 3 and 10 if their completed work is relevant."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 10,
          "text": "- Platform / infrastructure: consider Days 17–20.",
          "label": "Write portfolio.md: - Platform / infrastructure: consider Days 17–20."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 11,
          "text": "- Multi-agent systems: consider Days 11–14.",
          "label": "Write portfolio.md: - Multi-agent systems: consider Days 11–14."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 12,
          "text": "- Select 4–6 finished, relevant projects; use actual README results and rewrite each bullet for the job.",
          "label": "Write portfolio.md: - Select 4–6 finished, relevant projects; use actual README results and rewrite each bullet for the job."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 13,
          "text": "## Two-minute walkthrough",
          "label": "Write portfolio.md: ## Two-minute walkthrough"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 14,
          "text": "- Problem (15s): one repeatable starting point for independent projects.",
          "label": "Write portfolio.md: - Problem (15s): one repeatable starting point for independent projects."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 15,
          "text": "- Architecture (35s): typed schemas, shared fixture tool, HTTP/UI adapters, eval runner.",
          "label": "Write portfolio.md: - Architecture (35s): typed schemas, shared fixture tool, HTTP/UI adapters, eval runner."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 16,
          "text": "- Hardest decision (25s): fixture versus live calls; deterministic tests now, model evaluation later.",
          "label": "Write portfolio.md: - Hardest decision (25s): fixture versus live calls; deterministic tests now, model evaluation later."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 17,
          "text": "- Evidence (25s): 4/4 cases pass answer and evidence contracts; state the denominator and baseline not run.",
          "label": "Write portfolio.md: - Evidence (25s): 4/4 cases pass answer and evidence contracts; state the denominator and baseline not ru"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 18,
          "text": "- Next step (20s): build the first real agent, run a comparable original baseline and evaluate failures.",
          "label": "Write portfolio.md: - Next step (20s): build the first real agent, run a comparable original baseline and evaluate failures."
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 19,
          "text": "## Practice technical answers (60–90 seconds each)",
          "label": "Write portfolio.md: ## Practice technical answers (60–90 seconds each)"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 20,
          "text": "1. Why separate unit tests from evaluations? Tests protect contracts; evals score defined cases for task outcomes. Both run independently in the template.",
          "label": "Write portfolio.md: 1. Why separate unit tests from evaluations? Tests protect contracts; evals score defined cases for task "
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 21,
          "text": "2. Why use a shared core? Adapters translate I/O while the same validated behavior is exercised by API and UI tests. An alternative is duplicating logic, which risks drift.",
          "label": "Write portfolio.md: 2. Why use a shared core? Adapters translate I/O while the same validated behavior is exercised by API an"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 22,
          "text": "3. Why not claim baseline improvement? The original agent has not been run on comparable cases. The 4/4 fixture result is measured; improvement is not.",
          "label": "Write portfolio.md: 3. Why not claim baseline improvement? The original agent has not been run on comparable cases. The 4/4 f"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 23,
          "text": "4. How do you reproduce results? Restore the locked environment, run the same dataset and compare reviewed raw grades and generated report; verify configuration and dataset identity.",
          "label": "Write portfolio.md: 4. How do you reproduce results? Restore the locked environment, run the same dataset and compare reviewe"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 24,
          "text": "5. What would you improve? Replace the synthetic fixture with a task-specific held-out evaluation, inspect failures, add bounded live integration, then measure outcomes.",
          "label": "Write portfolio.md: 5. What would you improve? Replace the synthetic fixture with a task-specific held-out evaluation, inspec"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 25,
          "text": "## Daily practice",
          "label": "Write portfolio.md: ## Daily practice"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 26,
          "text": "- Speak the answers aloud; time each response, note unanswered follow-ups and return to the actual project artifacts.",
          "label": "Write portfolio.md: - Speak the answers aloud; time each response, note unanswered follow-ups and return to the actual projec"
        },
        {
          "kind": "add",
          "file": "agent-template/docs/portfolio.md",
          "at": 27,
          "text": "- Do not recite this guide verbatim. Explain your own decision and numbers; update results before updating the resume.",
          "label": "Write portfolio.md: - Do not recite this guide verbatim. Explain your own decision and numbers; update results before updatin"
        },
        {
          "kind": "terminal",
          "command": "git add -- README.md evals/report.py tests/test_report.py results.md docs/project-standard.md docs/demo.md docs/portfolio.md",
          "label": "Stage only the reviewed evidence and standards",
          "output": "Observed: seven intended staged files."
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --check; git diff --cached --stat",
          "label": "Review the proposed commit",
          "output": "Observed: whitespace check passed; 7 files changed, 161 insertions, 5 deletions."
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Add measured results and portfolio delivery standards\"; git status -sb",
          "label": "Commit the final template source",
          "output": "Observed: 9b22fa6 Add measured results and portfolio delivery standards; clean main; 32 tracked files."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; git clone --no-local ./agent-template ./clean-template; Set-Location clean-template",
          "label": "Create an independent clean checkout",
          "output": "Observed: independent clean Git clone created."
        },
        {
          "kind": "terminal",
          "command": "uv sync --locked --offline",
          "label": "Recreate the environment using the cached locked artifacts",
          "output": "Observed: new .venv created; 49 packages resolved, 48 installed. Cache hardlink fallback warning; full copy succeeded."
        },
        {
          "kind": "terminal",
          "command": "uv lock --check --offline; uv run --locked --offline python -m pytest -q",
          "label": "Run all template tests from the fresh checkout",
          "output": "Observed: lock valid; 16 passed, 1 Starlette TestClient/httpx deprecation warning."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --offline python evals/run_evals.py; Get-FileHash evals/results/latest.json; Get-FileHash evals/results/fixture.json",
          "label": "Reproduce the raw grades",
          "output": "Observed: 4/4 fixture cases passed; generated latest.json matched the tracked fixture.json byte for byte."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked --offline python evals/report.py; git diff --exit-code -- results.md",
          "label": "Reproduce the portfolio evidence",
          "output": "Observed: all three metrics 4/4 (100.0%); results.md unchanged."
        },
        {
          "kind": "terminal",
          "command": "git check-ignore .env .env.local .streamlit/secrets.toml evals/results/latest.json; git status -sb",
          "label": "Confirm local-only artifacts remain outside tracked history",
          "output": "Observed: all four paths ignored; clean main tracking origin/main."
        },
        {
          "kind": "terminal",
          "command": "uv run --locked uvicorn api.main:app --host 127.0.0.1 --port 8000",
          "label": "Start a local API process for a real HTTP smoke test",
          "output": "Observed: independent local Uvicorn process started on a temporary loopback port (18761)."
        },
        {
          "kind": "terminal",
          "command": "Invoke-RestMethod http://127.0.0.1:8000/health",
          "label": "Verify the live local health endpoint",
          "output": "Observed: {\"status\":\"ok\",\"mode\":\"fixture\"}"
        },
        {
          "kind": "terminal",
          "command": "Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/ask -ContentType 'application/json' -Body '{\"question\":\"What is uv?\"}'",
          "label": "Exercise the known answer through HTTP",
          "output": "Observed: {\"answer\":\"uv manages Python environments and dependencies.\",\"evidence_id\":\"fixture-uv\",\"mode\":\"fixture\"}"
        },
        {
          "kind": "terminal",
          "command": "Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/ask -ContentType 'application/json' -Body '{\"question\":\"What is the population of Mars?\"}'",
          "label": "Verify the unsupported question boundary",
          "output": "Observed: {\"answer\":\"I do not have fixture evidence for that question.\",\"evidence_id\":null,\"mode\":\"fixture\"}"
        },
        {
          "kind": "terminal",
          "command": "Ctrl+C (in the API server terminal)",
          "label": "Stop only the temporary local service",
          "output": "Observed: authoring smoke process terminated normally."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ../python-readiness; uv run --locked --offline python -m pytest -q",
          "label": "Verify the original readiness lab still passes",
          "output": "Observed: 19 passed."
        },
        {
          "kind": "terminal",
          "command": "Set-Location ..; Get-Command docker,ollama -ErrorAction SilentlyContinue",
          "label": "Review remaining external environment gates",
          "output": "Authoring limitations: Docker and actual Ollama runtime were unavailable; no live provider or tracing calls performed."
        },
        {
          "kind": "create",
          "file": "day0-handoff.md",
          "language": "markdown",
          "command": "New-Item -ItemType File -Path day0-handoff.md",
          "label": "Create the Day 0 acceptance checklist",
          "output": "(Illustrative: empty file created.)"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 0,
          "text": "# Day 0 — acceptance and Day 1 handoff",
          "label": "Write day0-handoff.md: # Day 0 — acceptance and Day 1 handoff"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 1,
          "text": "## Verified in authoring",
          "label": "Write day0-handoff.md: ## Verified in authoring"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 2,
          "text": "- [x] Readiness lab: 19 tests passed; local toolchain smoke and source provenance verified.",
          "label": "Write day0-handoff.md: - [x] Readiness lab: 19 tests passed; local toolchain smoke and source provenance verified."
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 3,
          "text": "- [x] Template: fresh Git clone, independent Python 3.12 environment, locked sync and 16 regression tests passed.",
          "label": "Write day0-handoff.md: - [x] Template: fresh Git clone, independent Python 3.12 environment, locked sync and 16 regression "
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 4,
          "text": "- [x] Fixture: 4/4 answer, evidence and joint contract passes; regenerated grades match tracked evidence; `results.md` unchanged.",
          "label": "Write day0-handoff.md: - [x] Fixture: 4/4 answer, evidence and joint contract passes; regenerated grades match tracked evid"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 5,
          "text": "- [x] API: real local HTTP health, known-input and unknown-input requests verified; service stopped afterward.",
          "label": "Write day0-handoff.md: - [x] API: real local HTTP health, known-input and unknown-input requests verified; service stopped "
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 6,
          "text": "- [x] Reviewed source template and documentation committed; private env files and generated latest results ignored.",
          "label": "Write day0-handoff.md: - [x] Reviewed source template and documentation committed; private env files and generated latest r"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 7,
          "text": "- [ ] Authoring limitation: Docker build/run, real Ollama inference, live cloud calls and hosted tracing not verified.",
          "label": "Write day0-handoff.md: - [ ] Authoring limitation: Docker build/run, real Ollama inference, live cloud calls and hosted tra"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 8,
          "text": "- [ ] Authoring follow-up: Starlette TestClient/httpx deprecation warning; investigate the migration with the locked regression suite.",
          "label": "Write day0-handoff.md: - [ ] Authoring follow-up: Starlette TestClient/httpx deprecation warning; investigate the migration"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 9,
          "text": "## Learner workstation checklist",
          "label": "Write day0-handoff.md: ## Learner workstation checklist"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 10,
          "text": "- [ ] Python 3.12 and uv installed; `uv python list --only-installed`, `uv --version`; project lock sync and tests pass.",
          "label": "Write day0-handoff.md: - [ ] Python 3.12 and uv installed; `uv python list --only-installed`, `uv --version`; project lock "
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 11,
          "text": "- [ ] Git configured with intended name/email; `git --version`, `gh auth status` after login; confirm GitHub profile and public repo settings.",
          "label": "Write day0-handoff.md: - [ ] Git configured with intended name/email; `git --version`, `gh auth status` after login; confir"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 12,
          "text": "- [ ] Editor ready: Python and Jupyter extensions; correct `.venv` interpreter; notebook kernel verified where needed.",
          "label": "Write day0-handoff.md: - [ ] Editor ready: Python and Jupyter extensions; correct `.venv` interpreter; notebook kernel veri"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 13,
          "text": "- [ ] Docker engine ready for required days: `docker version`, `docker run --rm hello-world`, `docker compose config`, then project build and smoke.",
          "label": "Write day0-handoff.md: - [ ] Docker engine ready for required days: `docker version`, `docker run --rm hello-world`, `docke"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 14,
          "text": "- [ ] Provider dashboard: selected model IDs, budget/spend controls reviewed, private `.env`; optional bounded key test only after deliberate setup.",
          "label": "Write day0-handoff.md: - [ ] Provider dashboard: selected model IDs, budget/spend controls reviewed, private `.env`; option"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 15,
          "text": "- [ ] Tavily configured privately when required; tracing opt-in with privacy and trace routing reviewed.",
          "label": "Write day0-handoff.md: - [ ] Tavily configured privately when required; tracing opt-in with privacy and trace routing revie"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 16,
          "text": "- [ ] Ollama available for local-model days: `ollama --version`, pull intended model and verify inference/embedding on compatible hardware.",
          "label": "Write day0-handoff.md: - [ ] Ollama available for local-model days: `ollama --version`, pull intended model and verify infe"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 17,
          "text": "- [ ] Node/npm versions satisfy the chosen MCP Inspector release; FFmpeg and FFprobe available for media projects.",
          "label": "Write day0-handoff.md: - [ ] Node/npm versions satisfy the chosen MCP Inspector release; FFmpeg and FFprobe available for m"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 18,
          "text": "- [ ] Original source collection cloned, exact revision and license recorded; select a concrete source agent for Day 1.",
          "label": "Write day0-handoff.md: - [ ] Original source collection cloned, exact revision and license recorded; select a concrete sour"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 19,
          "text": "- [ ] Review the template's README, results.md, demo plan and portfolio guide. Record real future metrics only after evaluation.",
          "label": "Write day0-handoff.md: - [ ] Review the template's README, results.md, demo plan and portfolio guide. Record real future me"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 20,
          "text": "## Day 1 start",
          "label": "Write day0-handoff.md: ## Day 1 start"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 21,
          "text": "1. Read the Day 1 requirements and choose a specific original agent; inspect its inputs, tools, dependencies and license.",
          "label": "Write day0-handoff.md: 1. Read the Day 1 requirements and choose a specific original agent; inspect its inputs, tools, depe"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 22,
          "text": "2. Create a new repository from the template (without its demo fixture claims); initialize its own Git history and resolve only required dependencies.",
          "label": "Write day0-handoff.md: 2. Create a new repository from the template (without its demo fixture claims); initialize its own G"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 23,
          "text": "3. Define the test and evaluation cases and grading criteria; run the original baseline where permitted.",
          "label": "Write day0-handoff.md: 3. Define the test and evaluation cases and grading criteria; run the original baseline where permit"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 24,
          "text": "4. Build the improved agent incrementally, keep code and tests in sync, and review measurable outcomes.",
          "label": "Write day0-handoff.md: 4. Build the improved agent incrementally, keep code and tests in sync, and review measurable outcom"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 25,
          "text": "5. Generate the new results.md, README, real demo and interview walkthrough using the project's evidence.",
          "label": "Write day0-handoff.md: 5. Generate the new results.md, README, real demo and interview walkthrough using the project's evid"
        },
        {
          "kind": "add",
          "file": "day0-handoff.md",
          "at": 26,
          "text": "Day 0 replay is complete. Real workstation readiness depends on the unchecked gates required by the next project.",
          "label": "Write day0-handoff.md: Day 0 replay is complete. Real workstation readiness depends on the unchecked gates required by the "
        },
        {
          "kind": "terminal",
          "command": "Get-Content day0-handoff.md; git -C agent-template status -sb; git -C python-readiness status -sb",
          "label": "Review the final handoff and independent repositories",
          "output": "Observed: template and readiness repositories clean; Day 0 source-level checks completed; learner/external gates remain explicit."
        }
      ]
    }
  ]
};
