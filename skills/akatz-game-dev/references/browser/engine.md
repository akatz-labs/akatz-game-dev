# Choosing a browser stack

Choose the smallest change that can deliver the requested playable scene.

Keep an existing engine that already supports the target. For a new project compare a representative scene. Three.js suits custom rendering with separately owned systems. Babylon.js supplies integrated 3D features. PlayCanvas offers a web engine with component workflows. LittleJS suits compact sprite-heavy prototypes. Q1K3 is a compact game to study for scope and packing.

Test asset loading, first input, collisions, camera, audio unlock and retry before committing. Use a shared action map and one simulation clock. Inspect actual rendering capabilities and provide a playable fallback for optional features. Keep build tools out of the client runtime.

## Playtest

Open from an empty cache on the intended browser. Walk, interact, lose, retry, background and resume. Record missing dependencies, input latency and startup cost. State which devices remain untested.

## Try asking

Choose a stack for this small browser game. Build a representative room and measure time to the first controllable action.

## References

[Carrera (@0xcarrera)](../sources.md#p9) · [mrdoob/three.js](../sources.md#r1) · [BabylonJS/Babylon.js](../sources.md#r2) · [playcanvas/engine](../sources.md#r3) · [KilledByAPixel/LittleJS](../sources.md#r4) · [phoboslab/q1k3](../sources.md#r5)
