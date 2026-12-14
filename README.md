# OpenMagia for Pinokio

![OpenMagia Pinokio cover](poster.png)

Pinokio launcher for [OpenMagia](https://github.com/davidaircloud/OpenMagia), a local-first AI video editor. The launcher repository contains only lifecycle scripts; it clones the application into `app/`, leaving the main OpenMagia repository independently maintained.

## Preview

![OpenMagia’s multimodal storyboard with scene drafts and visual previews](screenshots/storyboard.webp)

[See the editor, Cast, Animate and Magia screenshots](https://github.com/davidaircloud/OpenMagia/tree/feat/fastvideo-mlx#see-openmagia).

## Install directly

Paste this repository's public GitHub URL into Pinokio's **Download from URL** flow. Until clean-machine validation is complete, this launcher should be described as a release candidate rather than advertised as verified one-click support.

## Actions

- **Install Editor** clones OpenMagia and validates its Python sources and regression suite without downloading model weights.
- **Start** runs `server.py` as a Pinokio-owned daemon on a dynamically allocated port.
- **Open UI** appears when the server is ready.
- **Stop** stops the Pinokio daemon.
- **Update** fast-forwards both launcher and application repositories, then runs OpenMagia's regression suite before reporting success.
- **Install Generation Model** is a separate, explicit, license-gated download on supported Macs.

Updates do not delete or reset `projects/`, `media/`, `uploads/`, `data/`, `models/`, or `addons/`. These paths are ignored by the application repository and remain inside Pinokio's managed launcher directory.

The local compatibility checkout is validated against OpenMagia `89c1289`: shared Qwen Image model management, H3MLX support, completed-character queue recovery, the in-app New Project dialog, compact audio/video asset previews, preserved storyboard audio settings, and local AI continuity repair previews. The launcher keeps one application source in `app/`; it does not maintain a second copy of the editor implementation.

This preview branch installs OpenMagia’s `feat/fastvideo-mlx` branch, including the shared model picker and MiniMax H3 Images on Apple Silicon. **Update** follows the branch of the existing app checkout. The public launcher on `main` follows OpenMagia’s public default branch.

See the [OpenMagia image model comparison](https://openmagia.com/image-comparison.html)
for MiniMax H3 Images, Qwen Image and H3 video stills rendered with the same prompts.
Use **Update** on the preview branch to pick up the H3 Images rendering fix.

## Compatibility

| Capability | macOS Apple Silicon | macOS Intel | Linux | Windows |
| --- | --- | --- | --- | --- |
| Editor and existing-media workflow | Supported | Expected; clean-machine test pending | Expected; clean-machine test pending | Expected; clean-machine test pending |
| Timeline export | Supported with FFmpeg | Requires FFmpeg; test pending | Requires FFmpeg; test pending | Requires FFmpeg; test pending |
| Native MiniMax H3 generation | **Supported with 64+ GB RAM and ~278 GB disk** | Not supported | Not supported (CUDA backend not yet integrated) | Not supported (CUDA backend not yet integrated) |

The generation action requires the user to review and explicitly accept the [MiniMax H3 Community License](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE). It invokes OpenMagia's idempotent installer, so interrupted Hugging Face downloads resume rather than restart.

For automated testing after the operator has accepted that license, the same action can be invoked through Pinokio's terminal client with an explicit argument:

```sh
pterm start install-model.js --ref pinokio://127.0.0.1:42000/api/OpenMagia-Pinokio -- --acceptance='I ACCEPT'
```

Any other value still opens the license prompt and the installer independently checks the exact acceptance text before downloading.

## Local API

Once **Start** reports that OpenMagia is ready, use the URL shown by Pinokio (for example, `http://localhost:42003`). The API is local and requires no cloud account.

JavaScript:

```javascript
const state = await fetch("http://localhost:42003/api/state").then(response => response.json())
console.log(state.engine)
```

Python:

```python
import requests

state = requests.get("http://localhost:42003/api/state", timeout=10).json()
print(state["engine"])
```

cURL:

```sh
curl --fail --show-error http://localhost:42003/api/state
```

Replace `42003` with the dynamic port displayed by Pinokio. Project creation is available via `POST /api/projects` with JSON such as `{"name":"My project"}`, and media can be imported with `POST /api/upload` plus an `X-File-Name` header and the file bytes as the request body.

## Validation checklist

See [TESTING.md](TESTING.md). A registry listing does not imply endorsement or verified compatibility. Verified Discover placement requires publisher verification, review/testing, and transfer of the launcher repository to Pinokio Factory under Pinokio's current publishing policy.

## License

The launcher scripts are available under the MIT License. OpenMagia and downloaded models retain their own licenses.

## Editing automation update

The preview launcher now validates Magia chat, the built-in MCP bridge, the shared Inspector tool schema, generation context and the analysis jobs during install/update. It follows OpenMagia’s `feat/fastvideo-mlx` branch; use the matching launcher branch for the newest editing build.

New application features include three-way color wheels, LUT/HDR/Log input transforms, speed ramps, footage thumbnails, source-aware dissolves, reversible chat proposals, metadata-informed soundtrack drafts and reviewed song-lyric captions. Generation details remain with source media. The plugin button is hidden from the main player.

MCP: open OpenMagia Settings → Magia & agents, copy the generated client configuration, and test the connection. The configuration uses the live Pinokio-assigned port; do not assume port 8730. Audio word alignment requires the optional speech runtime when a transcript is not already available.

The current editing build includes separate storyboard/timeline Magia conversations, editable captions with installed macOS fonts, reusable Cast references, in-frame generation controls, project-shaped previews, and reviewed gap closing. MCP exposes typed image/video/music generation and arranging tools. Heavy generation jobs share a serial queue. See the application’s `docs/MAGIA_PRODUCTION.md` for usage and verification.

## Storyboard and editing update — December 14, 2026

OpenMagia is free and open source, with no subscription or pricing tiers. Model weights keep their own licenses and hardware requirements.

- Develop a multimodal storyboard with story drafts, recurring Cast, character references, scene previews and explicit scene approval before local production. Character creation has navigable details/scene steps and a reference-generation next action.
- The Magia panel presents editable proposals and a dedicated Magia edits sheet for resetting applied changes. Production summaries name missing references and use a purple confirmation action.
- Captions and on-screen text stack as attached layers inside the video Inspector, with font, spacing, text/background/glow colors and inline styling. Linked text follows its parent’s transform, animation and effects.
- Animate combines keyframes and transitions. Canvas selection and timeline selection stay connected; attached elements show their relationship on the timeline.
- MCP exposes caption colors and ordered Media-to-timeline placement through named, reviewed proposal tools. The launcher follows the same `feat/fastvideo-mlx` application branch as the standalone download.

Install and Update validate the caption grouping module as well as the existing runtime, then run the application regression suite.
