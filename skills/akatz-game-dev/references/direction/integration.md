# Editor bridges and agent ownership

Keep concurrent art, code and scene work from overwriting one another.

Identify project, engine version, active map, dirty assets and bridge capabilities. Verify readback first. An installed MCP package does not prove an attached editor. Unity MCP and EngineWire target different editors. Check available operations in the running version. Keep unsaved work intact.

Use a single scene integrator. Define each deliverable by ID, units, origin, forward axis, path, owner and acceptance view. If collaboration is authorized, let specialists work on isolated exports or additive scenes. Otherwise follow the same division in sequential passes. Do not let two processes save the main map.

For an editor change, capture selection and current values, apply one undoable adjustment where supported and read it back. Inspect import errors, prefabs or Blueprint references. Keep the native project workflow available if a bridge cannot perform a step. A playtest tool must produce an observed action and result.

## Playtest

Reopen a disposable test scene after saving. Enter play, move through the new object, then run a packaged build. Verify the same transform, collision and material in each and record editor-only failures.

## Try asking

Prepare a prop handoff and integrate it into one scene. Show editor readback, the live interaction and the exported build.

## References

[Pablo Ochoa (@ochoalabs)](../sources.md#p11) · [Riley Stahura (@riley_stahura)](../sources.md#p8) · [CoplayDev/unity-mcp](../sources.md#r23) · [ChiR24/Unreal_mcp](../sources.md#r24) · [genex-games/genex-desktop](../sources.md#r25) · [ahujasid/mcp-for-blender](../sources.md#r26) · [Donchitos/Claude-Code-Game-Studios](../sources.md#r21)
