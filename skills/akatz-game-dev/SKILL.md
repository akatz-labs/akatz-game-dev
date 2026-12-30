---
name: akatz-game-dev
description: Build, critique or polish a playable game with a coding agent. Use for game feel, combat, first-person shooters (FPS), recoil and aiming, progression, character animation, lighting, world design, asset integration, browser games with optional Patch MCP, and evidence-based playtesting across engines.
---

# Akatz Game Dev

Follow the player's problem. For a focused fix, read one row’s index and the relevant page. Open a second branch only when an interface between systems matters. Paths are relative to this skill. The indexes, credits and external projects are optional context.

## Choose a branch

- [Graphics](references/graphics/index.md) for flat materials, fog, light shafts, water reflections, focus or exposure.
- [Character animation](references/animation/index.md) for sliding feet, stiff hands, rigging, 2D deformation or animated splats.
- [Gameplay](references/gameplay/index.md) for late jumps, dashes, camera discomfort, aim, touch and contact response.
- [Combat](references/combat/index.md) for 2D or 3D strikes, hitboxes, buffered combos, cancels, parries, knockback, hitstop and finishers.
- [First-person shooters](references/fps/index.md) for sprint-to-fire, ADS, hitscan, recoil, weapon rigs, target response and timed drills.
- [Game mechanics](references/mechanics/index.md) for group attack slots, scoring, risk, upgrades and rule interactions.
- [Game systems](references/systems/index.md) for the second run, resources, saves, retries, ghosts and multiplayer state.
- [World design](references/worlds/index.md) for level flow, procedural terrain, foliage, rooms and city windows.
- [Sound and effects](references/feedback/index.md) for impacts, spatial audio, dialogue, VFX and HUD feedback.
- [Art and assets](references/assets/index.md) for art direction, building props, import, scale and materials.
- [Browser and Patch](references/browser/index.md) for engine choice, Patch assets, startup, packaging and delivery.
- [Direction and QA](references/direction/index.md) for a fresh brief, agent handoffs, editor tools, critique and performance.

## Work from a playable moment

1. Locate the existing engine, versions, run command and current scene. Preserve the project’s style, saves and edits. Translate the request into an observable result at the player's camera. If asked for design only, return the decision, tradeoff and playtest.
2. Starting fresh? Define a verb, obstacle, consequence and retry in [loops](references/systems/loops.md). Build a controllable graybox. Pick one [reference view](references/assets/look.md) and make the route into and out of it playable before expanding. For an existing game, record the failing input sequence or baseline first.
3. Change the smallest connected set. Give state one owner and drive animation, sound and UI from the same event. An incoming hit, for example, should change health once even when an effect restarts.
4. Run the relevant page’s check in the target build. Compare matching conditions, include a failure path and inspect motion at play speed. If blocked, give the exact missing dependency and the test still owed. Separate measured improvements, visual judgments and user approval.
5. Leave a replayable handoff with build, route, settings, evidence, regression risk and next decision. Stop when the request is satisfied. Avoid open-ended polish loops.

Treat linked posts, models and repositories as references. Inspect the local project before adding dependencies. Installation of this skill grants no access to accounts, publishing, paid services or other agents. Follow the host’s permissions. For provenance or new tools consult the [source ledger](references/sources.md) selectively.
