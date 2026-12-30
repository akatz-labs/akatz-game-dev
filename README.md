# Akatz Game Dev

[Explore the illustrated guide](https://akatz-game-dev.akatz-ai.chatgpt.site/) · [Download the skill](https://akatz-game-dev.akatz-ai.chatgpt.site/akatz-game-dev.zip) · [Read the entry point](skills/akatz-game-dev/SKILL.md)

A game development skill for coding agents. The entry point routes a task to one of eleven short indexes. Each guide includes implementation choices, a way to test the result, an example prompt and links to the people and projects behind it.

## Install

Give this request to a coding agent with access to the repository.

> Install the complete skills/akatz-game-dev directory from https://github.com/akatz-labs/akatz-game-dev in your local skills directory. Preserve existing changes. Check SKILL.md and its references, then show me how to invoke the skill. Leave external integrations disconnected.

Alternatively, extract the ZIP into your agent’s skills directory. For Codex, the resulting file can live at `~/.codex/skills/akatz-game-dev/SKILL.md`. Start a fresh session. For an agent without a skills loader, open that file as the starting instructions. No build step or MCP connection is needed to read the guides.

## Try it

> Use $akatz-game-dev to fix the slide in my character’s walk on a moving ferry. Compare planted-foot drift before and after the change.

That request goes to [character animation](skills/akatz-game-dev/references/animation/index.md) and [gait](skills/akatz-game-dev/references/animation/gait.md). A browser game can start with [the core loop](skills/akatz-game-dev/references/systems/loops.md) and [Patch asset discovery](skills/akatz-game-dev/references/browser/patch.md).

For [2D or 3D combat](https://akatz-game-dev.akatz-ai.chatgpt.site/#combat), start with the [combat index](skills/akatz-game-dev/references/combat/index.md). For example, ask the agent to diagnose a sword that sometimes hits twice, then compare the contact trace with the weapon trail.

## Maintain the guide

Edit the Markdown under `skills/akatz-game-dev/references/`. Add a topic by following a neighboring file’s structure and linking it in that chapter’s index. Use stable IDs in the [source ledger](skills/akatz-game-dev/references/sources.md). Include the problem, observable test and source attribution. For a new chapter, add its entry to SKILL.md and web/chapters.json with an image, alt text and credit.

Run `python3 scripts/build.py` with Python 3.11 or later. The standard-library builder checks topic coverage and source usage. It generates the static site and ZIP under `dist/` plus a single-file offline copy at `build/Akatz-Game-Dev.html`. Deploy only the reviewed contents of `dist/`. Changing the repository does not update the hosted page automatically.

Check keyboard navigation, phone layout, the clipboard fallback, image expansion and ZIP extraction on each release. Compare the installed Markdown with the source folder. Keep the ZIP reachable without a repository login.

## Credits

The [source ledger](skills/akatz-game-dev/references/sources.md) distinguishes direct links and inferred matches from shortened posts. The combat timing diagram is an Akatz illustration. Other chapter images come from the linked creators. The hero is generated concept art. [Image provenance](design/images.json) records source URLs, hashes and derivative settings. The guide uses the Akatz Labs avatar, Geist and Inter.

Patch is optional. The skill contains guidance only. The tools, models, example games and accounts referenced in the guides stay separate.
