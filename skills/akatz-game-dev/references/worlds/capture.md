# Captured environments and splats

Turn a captured scene into a playable space with explicit collision and camera limits.

Calibrate scale against a known distance and align the horizon. Draw a walkable envelope from views with good coverage. Add low-complexity collision, floor and obstruction proxies in the same coordinates. Keep interactive doors and breakable props separate from the backdrop.

Test sorting where opaque meshes cross translucent splats. Inspect depth writes, silhouettes and gaps at camera extremes. Put playable landmarks in reliable regions and select a fallback representation for devices that cannot load the scene. Use the animation branch for changing drawings.

## Playtest

Walk the route in reverse, duck behind a wall and rotate quickly. Check collisions against visible edges, missing backs, startup bytes and peak memory.

## Try asking

Make the captured plaza walkable. Overlay the collision proxy and show where camera limits or new geometry are needed.

## References

[sparkjsdev/spark](../sources.md#r9) · [playcanvas/engine](../sources.md#r3) · [After The Wind (@afterthewinddev)](../sources.md#p10)
