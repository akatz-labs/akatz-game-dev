# Akatz Game Dev

[Explore the illustrated guide](https://akatz-game-dev.akatz-ai.chatgpt.site/) · [Download the skill](https://akatz-game-dev.akatz-ai.chatgpt.site/akatz-game-dev.zip) · [Read the entry point](skills/akatz-game-dev/SKILL.md)

A game development skill for coding agents. The entry point routes a task to one of twelve short indexes. Each guide includes implementation choices, a way to test the result, an example prompt and links to the people and projects behind it.

## Install

Give this request to a coding agent with access to the repository.

> Install the complete skills/akatz-game-dev directory from https://github.com/akatz-labs/akatz-game-dev in your local skills directory. Preserve existing changes. Check SKILL.md and its references, then show me how to invoke the skill. Leave external integrations disconnected.

Alternatively, extract the ZIP into your agent’s skills directory. For Codex, the resulting file can live at `~/.codex/skills/akatz-game-dev/SKILL.md`. Start a fresh session. For an agent without a skills loader, open that file as the starting instructions. No build step or MCP connection is needed to read the guides.

## Try it

> Use $akatz-game-dev to fix the slide in my character’s walk on a moving ferry. Compare planted-foot drift before and after the change.

That request goes to [character animation](skills/akatz-game-dev/references/animation/index.md) and [gait](skills/akatz-game-dev/references/animation/gait.md). A browser game can start with [the core loop](skills/akatz-game-dev/references/systems/loops.md) and [Patch asset discovery](skills/akatz-game-dev/references/browser/patch.md).

For [2D or 3D combat](https://akatz-game-dev.akatz-ai.chatgpt.site/#combat), start with the [combat index](skills/akatz-game-dev/references/combat/index.md). For example, ask the agent to diagnose a sword that sometimes hits twice, then compare the contact trace with the weapon trail.

## Range 04

[Play the browser range](https://akatz-game-dev.akatz-ai.chatgpt.site/range/) · [Read the FPS chapter](https://akatz-game-dev.akatz-ai.chatgpt.site/#fps) · [Download the standalone game](https://akatz-game-dev.akatz-ai.chatgpt.site/range-04.zip)

Click to capture the mouse. Use WASD to move, Shift to sprint, C to crouch, Space to jump, left click to fire, right click to aim and R to reload. T opens live tuning, G switches between practice and a timed ten-hit drill, and X resets. On touchscreens use the stick and drag to look. Compare Classic, Swift and Heavy, or adjust one parameter at a time. Settings and unmodified profile records stay in browser storage.

This is an original Three.js test scene. The [Kestrel rig by Nice Labs](https://nicelabs.itch.io/kestrel-free-fps-rifle) provides the rifle, skinned arms and two animation clips. We added an optic, surface shading, shot and reload blending, a moving training robot and nine edited effects from OpenAI Sound. See the [animation and audio notes](design/range.md) for the reference footage and playtest. The [FPS index](skills/akatz-game-dev/references/fps/index.md) explains the choices. The [Patch asset manifest](range/credits.json) includes seven Poly Haven entries with file hashes. The builder checks these files before bundling. The range needs WebGL 2 and an HTTP origin. Serve an extracted game ZIP from its root. All runtime files are local.

### Regenerate surface detail

Range 04 layers two shared [MapSynth](https://github.com/xirtus/Mapsynth/tree/5c0d7053427b25936bfa1a5208ef1c226f54d26e) tiles over its scans. The game and standard build use the committed WebP files. Rust and uv are only needed to regenerate them. Use the linked source revision and run the following from the game repository.

```sh
cargo build --locked --release --bin mapsynth --manifest-path /path/to/Mapsynth/Cargo.toml
uv run scripts/bake_surfaces.py /path/to/Mapsynth
```

The second command checks reproducibility without changing the assets. To create a variant, edit the MapSynth recipes in [credits.json](range/credits.json), rerun the second command with `--write` and run `npm run build`. Inspect the changed maps and hashes together. The pinned CLI reads the seed from the preset. The baker edits a temporary copy and packs normal XY, centered tone and roughness into linear RGBA. Keep alpha unpremultiplied.

[Surface shading](range/surfaces.js) samples each detail tile at two scales. [Yard materials](range/yard.js) set the repeat length and blend strength. The 512 px gravel covers 0.91 m and follows the lane paint. The 384 px sandstone covers 1.37 m on walls. The distant cliffs use a coarser UV layout. If a detail file fails to load, the base maps remain available. Follow the [comparison checks](skills/akatz-game-dev/references/graphics/procedural.md) before adopting a different bake.

## Maintain the guide

Edit the Markdown under `skills/akatz-game-dev/references/`. Add a topic by following a neighboring file’s structure and linking it in that chapter’s index. Use stable IDs in the [source ledger](skills/akatz-game-dev/references/sources.md). Include the problem, observable test and source attribution. For a new chapter, add its entry to SKILL.md and web/chapters.json with an image, alt text and credit.

This checkout links `.agents/skills/akatz-game-dev` to the maintained skill for project-only discovery. With Node.js 22+, npm and Python 3.11+, run the following from the repository root.

```sh
npm ci
npm test
npm run build
python3 -m http.server --bind 127.0.0.1 --directory dist
```

The builder checks topic coverage and source usage. It generates the static site and ZIP under `dist/` plus a single-file offline copy at `build/Akatz-Game-Dev.html`. Deploy only the reviewed contents of `dist/`. Changing the repository does not update the hosted page automatically.

For a future Patch release, use the individual files under `dist/range/` with `index.html` at the root and the separate `build/range-04.recipe.json` for the asset credits. The ZIP is for download. The build does not upload anything. Test controls, audio, pointer capture and asset loading inside a Patch draft before publishing.

Check keyboard navigation, phone layout, the clipboard fallback, image expansion and ZIP extraction on each release. Compare the installed Markdown with the source folder. Keep the ZIP reachable without a repository login.

## Credits

The [source ledger](skills/akatz-game-dev/references/sources.md) distinguishes direct links and inferred matches from shortened posts. Akatz Labs drew the combat timing diagram and captured the Range 04 screenshot. Other chapter images come from the linked creators. The hero is generated concept art. [Image provenance](design/images.json) records source URLs, hashes and derivative settings. The guide uses the Akatz Labs avatar, Geist and Inter.

Patch is optional. The skill contains guidance only. The tools, models, example games and accounts referenced in the guides stay separate.
