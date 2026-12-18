# GradStudio Projects — reference standard

## Rules to Build Simulator

**Mandatory for every new or upgraded developer-replay simulator.** Before writing any code, open the approved [Generative AI Studio live simulator](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=1) and inspect its [complete source template](./generative-ai-studio/). Follow this template's layout, interactions, replay engine, chapter navigation, mentor guidance, and stability fixes. Reuse the proven implementation rather than inventing a new viewer for each project. Adapt the project, language, phases, source, commands, and learning content—not the established workbench behavior.

Generative AI Studio supersedes [RAG from Scratch](./rag-from-scratch/) as the default simulator template. RAG remains an independent historical project; preserve its files and URLs. The owner's explicit new requirements take precedence over these rules.

### 1. Plan the real project before building

- Extract all concepts from the supplied chapter, syllabus, or requirements; map them to a practical project with a clear problem, features, prerequisites, dependencies, data, and acceptance tests.
- Organize the build into logically dependent **phases → chapters → actions**, with unique, stable IDs and meaningful titles. Make a phase plan and progress checklist before implementation.
- Choose the number of phases, chapters, and actions based on actual work; never force an arbitrary quota (e.g. 100 actions per phase). The reference's 12 phases and 4,283 actions are examples, not mandatory counts.
- Build one cumulative working project unless the owner requests independent projects. Cover all required concepts and clearly distinguish supplementary concepts. Avoid unnecessary features and repetitive content.

### 2. Simulate a real developer, not a finished code dump

- Begin with an empty workspace and show environment checks, project/folder creation, dependency setup, configuration, source files, tests, and logical Git milestones in their natural order.
- Write code **one meaningful editor action at a time**, typically one source line at a time. Show edits, terminal commands/results, file creation, testing, debugging, review, refactoring, integration and commits where appropriate.
- Each action advances exactly one simulated minute. Maintain one continuous global action index and clock (D01 HH:MM, D02, etc.), including all phase transitions. Do not restart time, action numbers, repository history, or source state at each phase.
- The next phase must begin exactly where the previous phase ended, retaining all working functionality and prior snapshots. Append new actions rather than regenerating or silently changing the existing history.
- Show credible mistakes and corrections when educationally meaningful. Strike out incorrect or superseded source lines and preserve them in the replay; visibly add the correction. Never silently erase the mistake, fabricate unnecessary errors, or include retired lines in the final runnable/copyable/downloadable code.
- Use authentic commands for the project's OS, language, dependencies, and directory. Keep terminal output and replay clocks clearly identified as simulated or illustrative, not actual execution evidence. Never claim a real test, training run, hosted API call, or commit took place unless it actually did.

### 3. Mentor explanations — connected developer narration

- Teach like an experienced technical YouTube instructor building alongside a beginner. Narrate meaningful edits, commands, architecture decisions, mistakes, corrections, tests and milestones as part of the ongoing project story—not as isolated one-line summaries.
- Connect the dots: establish what we have already built and why this particular step follows, explain the new concept and how it works, show why the chosen approach matters in this project, and connect naturally to the next meaningful step or downstream feature when relevant. Use an accurate example or analogy if it helps the reader understand.
- Use substantial beginner-friendly explanations with technical precision and professional tone. Define unfamiliar terms at first use, explain important identifiers and dependencies, and avoid assuming that the reader already understands them. Preserve technical terminology and explain it rather than diluting it.
- Let depth follow the complexity of the step. Important actions may warrant around 80–150 words or several short paragraphs; simple actions need less. No fixed word quota, filler, redundant recap, repetitive opening phrases, or fabricated narration for whitespace-only actions. Preserve genuine continuity across phases and chapters, not mechanically repeated transitions.
- Display the correct mentor narration for seeking, reverse stepping, chapter jumps and playback. Reset the note's scroll position when its content changes. Preserve mentor access when Replay details is minimized.
- Give mentor narration the remaining available sidebar height. Remove the dedicated keyboard reference section (retain working keyboard shortcuts and control tooltips). Use an internally scrollable note with paragraph breaks when longer text exceeds its allocated area; keep the phase, action and replay-time sections fixed and never move them as mentor length changes.

### 4. Required workbench layout and theme

- Follow the current Generative AI Studio workbench: dark graphite surfaces, **orange accents**, subtle neutral dividers, consistent small icons, clear labels, and a practical dark code-editor syntax palette by default. Do not revert to the old cyan/TRON accent or plain unhighlighted code.
- Provide working syntax theme choices (Dark editor, GitHub, Vibrant); change actual code token colors, reflect selected state, and preserve explicit preferences on reload. Keep the dark editor theme as the default for first-time readers.
- Prioritize reading space: use the approved ultra-minimal monochrome workbench with a single compact borderless playback toolbar, thin timeline slider, progress percentage and exact action count available, play/pause, first/previous/next, and replay time. Group speed, day/time jump and step jump in Replay settings; group wrapping, selected-line option, copy/download and editor/terminal switching in More tools. Retain accessible labels, tooltips, keyboard navigation and responsive usability. Hide visual scrollbars while preserving native scrolling, automatic reveal and keyboard access. Use thin resize dividers that highlight orange on interaction.
- Use a left activity rail and resizable/minimizable Explorer with separate File Explorer and Build phases views. Display directory hierarchy, branch and file counts, search, active file, and syntax selector.
- **Build phases must be expandable:** each phase contains meaningful chapter links, not just a flat list. Each chapter seeks to its real action range; show active phase/chapter and overall project progress.
- Keep the code editor central. Show real file paths, line numbers, simulated timestamps, syntax highlighting, exactly one current-action highlight, and visibly struck-out retired code. Provide separate Editor and Terminal views.
- Include a right **Replay details** sidebar with build progress, current phase, phase action progress, current action, replay time and an expandable-height mentor reading area. Keyboard shortcuts remain functional but do not occupy a dedicated sidebar section. Provide independent resize and minimize/restore controls with persistent preferred width and desktop visibility; when minimized, give that space to the editor and retain a fixed compact mentor area. On narrow screens use accessible drawers with explicit open/close controls, not unreachable hidden panels.

### 5. Stability and navigation are mandatory

- **No vertical jumping during replay.** Reserve consistent heights for phase names, current action, status chips, time, mentor text and other changing content. The mentor occupies the available remaining sidebar height and scrolls internally only when needed. Long text scrolls inside its own bounded section; short or missing text must not shift sections below it. Do not cause page-level scrolling during automatic replay.
- Automatically reveal the active file in the Explorer's own scroll container, expanding ancestor folders and resolving conflicting filters during replay navigation. Keep the active code line in view without moving the whole page. Respect deliberate file browsing/search until the next replay navigation event.
- Keep active phase/chapter visible and synchronize all controls with the same replay state. Moving backward reconstructs the exact earlier snapshot; seeking, chapter navigation, terminal switching and repeated play/pause must remain deterministic.
- Pause/resume from the current action; never reset playback unexpectedly, skip work or start overlapping playback loops. Stop correctly at the final action. Support previous/next and Space through keyboard shortcuts without interfering with form inputs.
- Every displayed button must perform its advertised action. Keep focus indicators, accessible names, toggle state, keyboard navigation, copy/download feedback, and responsive layouts functional. No dead buttons, clipped essential controls, duplicate highlights or whole-page horizontal overflow.

### 6. Repository structure and implementation

Use the approved template files from `Projects/generative-ai-studio/`:

| File or folder | Purpose |
|---|---|
| `index.html` | Workbench markup and controls |
| `workbench.css` | Shared visual conventions, compact responsive layout, stable panels, syntax palettes |
| `app.js` | Interaction bindings, chapter/file navigation, playback controls, theme and panel state |
| `engine.js` | Deterministic replay, timeline indexing and file snapshots |
| `timeline.js` | Project-specific phases, chapters/action ranges and ordered actions |
| `mentor.js` | Context-specific explanations keyed by continuous action number, or action-level mentor data |
| `project/` | Complete runnable final source, dependencies/configuration, tests, documentation; separate from the viewer |
| `README.md` | Phase plan, action ranges, prerequisites, run commands, limitations, actual verification and preview links |

Place each new simulator under `Projects/<project-slug>/`; preserve the reference and unrelated projects. Reuse the template engine and UI behavior, adapting project-specific labels, counts, chapter definitions, file paths, command prompts and supported language highlighting. Keep the viewer static-host compatible and ensure it does not execute arbitrary project shell commands in the browser. Do not embed secrets or credentials. Add a project entry to `Projects/index.html` when publishing a new project.

### 7. Acceptance checklist — before marking a simulator complete

- [ ] Implemented all planned phases and chapter concepts; no missing required source, abrupt handoffs or artificial action padding.
- [ ] Check every action/index/timestamp and phase boundary; reverse seek through phases and chapter starts. Reconstruct final source and compare every file against committed runnable source (byte-for-byte or Git blob hash). Verify retired lines remain visible historically but are excluded from exported working code.
- [ ] Run the project's available build, compilation, unit/integration tests and relevant smoke workflows. Report real pass/fail/skip counts, limitations and any unavailable dependency or external service separately from illustrative replay output.
- [ ] Check JavaScript syntax and actual browser behavior: first/previous/next, play/pause/resume/end, speed, slider, day/time and step jumps, phase/chapter expansion and selection, file search/tree/auto-follow, sidebar resize/minimize/restore, all syntax themes and persistence, line wrap, selection, copy/download, editor/terminal, keyboard shortcuts and narrow-screen drawers.
- [ ] Test multiple phases and unusually short/long phase/action/mentor text: section positions stay fixed, long text remains readable, active code and file remain in view, and there are no uncaught JavaScript errors. Check wide desktop, narrow desktop and mobile, including approximately 1440×900, 1024×800 and 390×844.
- [ ] Verify the GitHub commit, exact updated files, preserved earlier history, project progress, and live GitHub Pages preview if available. Use versioned assets when needed to avoid stale cached UI. Do not claim live deployment or browser verification that did not occur.

### 8. Delivery and continuity

- After each requested phase, publish its actual cumulative source and replay, update the README's implemented/remaining phase status and action range, and give the direct GitHub Pages link that opens that phase (`?phase=N`). Keep a single continuous global timeline.
- Use the same template for every subsequent project and preserve earlier chapters, source history, UI features and fixes. If the owner asks for another phase, continue the existing work rather than making a disconnected demo.
- Final delivery must include the interactive GitHub Pages link, source link, completed/remaining progress, and concise verified test results. Separate actual evidence from simulated history; disclose anything untested.

**Approved reference:** [Open the working Generative AI Studio simulator](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/?phase=1&ui=focus-panels-2) · [Source and phase documentation](./generative-ai-studio/README.md).
