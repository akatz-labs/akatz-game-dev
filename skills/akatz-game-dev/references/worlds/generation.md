# Procedural terrain and foliage

Make generated spaces traversable, stable and consistent across chunk boundaries.

Derive independent seeds from world seed, generator version, chunk and layer so an extra tree does not move a quest. Sample elevations at shared world coordinates. Include neighboring samples in normals. Match edge resolution across levels or stitch the border. Ensure terrain collision uses the same heights as rendering.

Place flora using slope, moisture, exposure and exclusion masks for trails and doors. Use clustered families with varied age and scale. Instance repeated geometry. Check whether distant shadows cost more than the trees themselves.

Use WaveFunctionCollapse where local adjacency matters. Reserve entrance and exit sockets, propagate allowed neighbors, then run a reachability test using the actual step, clearance and jump rules. On contradiction retain the seed and failed constraints. Repair the blocked region or use an authored connector.

## Playtest

Generate adjacent chunks in opposite orders, return after eviction and compare shared edges, props and routes. Traverse the steepest valid grade and check a seeded case that previously trapped players.

## Try asking

Generate a forest around this road without moving its landmarks. Show a failed seed and how the corrected path passes a capsule sweep.

## References

[ZyFou/ProceduralTerrains](../sources.md#r6) · [dgreenheck/ez-tree](../sources.md#r7) · [mxgmn/WaveFunctionCollapse](../sources.md#r8) · [Riley Stahura (@riley_stahura)](../sources.md#p8)
