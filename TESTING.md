# Release validation

## Automated checks

- [x] All launcher JavaScript parses with Node.js.
- [x] Metadata is valid JSON and references a repository-local icon.
- [x] Menu states cover uninstalled, installed, starting, running, model-installing, and updating states.
- [x] Start uses Pinokio's dynamic `{{port}}` rather than a fixed port.
- [x] Stop targets only the Pinokio-owned `start.js` daemon.
- [x] Update uses fast-forward-only pulls and does not reset application state.
- [x] Model installation is separate from editor installation and requires exact license acceptance.
- [x] OpenMagia's installer is resumable after interruption.
- [x] Install and Update run OpenMagia's application regression suite before reporting success.

## Clean-machine matrix required before advertising one-click support

- [x] Fresh Pinokio import from the public launcher URL.
- [x] Editor installation and first launch.
- [x] Stop and relaunch.
- [x] Launch while OpenMagia's usual port 8730 is occupied; confirm Pinokio selects another port.
- [x] Interrupt a model download, rerun it, and confirm existing shards are reused.
- [x] Update after creating a project and importing media; confirm both remain intact.
- [x] Generate a short clip on a 64+ GB Apple Silicon Mac with both checkpoints installed.
- [x] Export that clip and play the resulting MP4.
- [ ] Smoke-test editor startup on Intel macOS, Linux, and Windows, or narrow the listing platforms.

Record the Pinokio version, operating system, architecture, memory, available disk, OpenMagia commit, launcher commit, and outcome for each run. Do not check off hardware-dependent tests based only on static analysis.

## Apple Silicon verification run — 2026-09-03

- Pinokio: 8.2.0 arm64, notarized application release
- Host: macOS 26.6.2 arm64, Apple M5 Max, 104 GB RAM
- OpenMagia: `c0ddf610d0d6b27e7c6a982d69c08a9da8087415`
- Public launcher baseline imported: `87c2a3e3506825292e2ad8957023d21a37daf425`
- Dynamic launch URL: `http://localhost:42003`; HTTP and `/api/state` returned successfully
- Occupied-port test: an independent server held port 8730 while OpenMagia remained ready on port 42003
- Update preservation: project `Pinokio Update Preservation 2026-09-03` and its 1,756,428-byte uploaded image survived the update and relaunch
- Download recovery: the MiniMax H3 installer was interrupted, preserved its partial cache, reused completed files on the next run, and completed both FL2VA and Ref2VA after Hugging Face authentication
- Native generation: `Pinokio Verification Clip`, 512×512, 8 requested frames, 2 denoising steps, completed as a silent 0.916667-second H.264 MP4 and was inserted on the base timeline
- Export: OpenMagia produced a 512×512 H.264 MP4 at 24 fps; FFmpeg decoded the complete file without error, Safari played it through the local OpenMagia URL, and SHA-256 was `aa3d16ae0a34efe25d8c72d60ca95a754242dde63f0a9d3d2319b6e162e9b894`.
- Generation validation exposed an API boundary defect: one denoising step was accepted although h3 requires at least two. The application now clamps this value to two and includes a regression test.

Non-Apple-Silicon rows remain unchecked until they have been exercised on the stated hardware.

## Current release compatibility — 2026-09-23

- OpenMagia `761688a` passes all 254 Python regression tests; the existing JavaScript effect and decoder checks remain part of the launcher lifecycle.
- Shared-style preservation, standardized video/music composers, YuE 2 LoRA validation, live OBS output, loop playback, stacked timeline effects, and audio-only MP3 export are included in the application release.
- The launcher Install and Update actions now run that regression suite after source validation.
- The lifecycle contract is unchanged: the launcher follows OpenMagia's latest `main`, uses a Pinokio-assigned port, and preserves projects, media, models, settings, and add-ons during updates.

## Local compatibility verification — 2026-10-24

- Application source: `89c128971736767fb5b233194cdd512687355c4d`. The ignored `app/` checkout has the identical tracked tree as the standalone OpenMagia checkout. It follows the public application URL and tracks `origin/main`; the new commits remain local until publication.
- Launcher validation passed and preserved the existing `app/` checkout. Menu-state tests now execute in a temporary directory instead of deleting/replacing the real application directory.
- The copied application started successfully on loopback port 8731. Its HTML, CSS, and JavaScript responses matched the standalone source byte-for-byte. The smoke-test server was stopped afterward.
- Standalone application: 289 Python tests and the JavaScript storyboard project-scope test passed. A native 15-second H3MLX generation and two-cut audio export checks also passed in the standalone install. Local AI continuity choices, preview toggles, selected-scene application and re-audit were exercised there.
- No model weights, personal projects, local credentials, caches, trial renders or screenshots were copied into the launcher checkout or included in Git. The application directory is ignored by this launcher repository.
- This is source/lifecycle-script compatibility and an application startup check, not a new Pinokio GUI installation, model download, or cross-platform hardware certification.

The Pinokio `app/` checkout independently passed all 289 Python tests and the JavaScript project-scope test using the existing managed FFmpeg executable. The launcher menu test was rerun with the real checkout present; it left that checkout intact.

## Character composition compatibility — 2026-11-10

The local Pinokio application checkout was fast-forwarded to OpenMagia `7deb423`. When FastVideo is selected, Compose Character uses native MiniMax H3 for its reference turnaround. Regular video generation keeps the selected backend. The launcher checks and 27 targeted application tests passed, including a regression test for the character sheet launch command. No fresh Pinokio GUI installation was tested.

Public Install and Update still follow OpenMagia's upstream `main` and will receive the fix once it lands there. The launcher does not bundle a separate copy of the editor.

## Integrated production checkpoint — December 13, 2026

Application commit: `51113b534a9417a4ad7a07ecdf38acc1fca9ace7`. The 439-test application suite passes with one skip; JavaScript checks, storyboard/caption browser acceptance and stdio MCP generation/arranging checks passed. Generation workflow browser tests use deterministic FFmpeg media, not a fresh AI quality benchmark. Install/update compilation now includes the caption renderer bridge, production/Cast services and generation/arranging tools. Native styled captions require macOS and its command-line toolchain; no fonts are bundled. No fresh Pinokio GUI installation was performed for this checkpoint.

## Subtitle and production follow-up

Validated against desktop commit `cd38d19`: 442 Python tests (one skipped), storyboard browser workflow, and launcher validation passed. Speech readiness checks the installed runtime imports; empty transcription reports no detected words. Storyboard production reviews final look before generation and preserves planning images separately from video takes.

## Storyboard, attached text and MCP release — December 14, 2026

Launcher 0.3.6 compiles `caption_group.py` alongside the caption renderer bridge and shared editing/production tools. The standalone application passes 465 Python tests (one skip), the JavaScript effect/decoder checks and browser acceptance for storyboard summaries, attached styling, text layers, animation and selection. The real MCP bridge verifies color fields, caption styling, and ordered Media-to-timeline placement/apply/reset. `node test/validate.js` passes.

Install clones OpenMagia `main`; update retains the existing application branch and never bundle user projects or models. No fresh Pinokio GUI installation or cross-platform generation benchmark is claimed for this release.
