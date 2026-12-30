# Lighting and exposure

Separate the light reaching an object from the way the camera exposes it.

Choose a player-height shot with sun, shade and an interactable. Lock time, exposure, white balance and tone mapping. Take an unlit base-color capture to uncover baked highlights or dark albedo, then a neutral gray override to isolate light transport.

Start with a single motivated key. Read cast-shadow direction and grounding before adding sky fill. For static spaces compare baked bounce with the moving actor's probe lighting. For moving doors, inspect whether baked shadows contradict the open state. Keep short-range occlusion local to seams and avoid doubling baked AO.

If actors float, inspect shadow distance, cascade transitions and bias at the feet before adding contact shadows. If the interior disappears, fix bounce or design an adaptation transition before brightening every source.

## Playtest

Walk from sun through a doorway, stop, then look back. Compare locked exposures first and restore gameplay adaptation for a second pass. Keep outline, path and cue legible without a brightness pump.

## Try asking

Make the lantern guide the player through the gate. Show me the same approach with only the sun, then with bounce and lantern light.

## References

[Mike Yan (@mikewty)](../sources.md#p1) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [Riley Stahura (@riley_stahura)](../sources.md#p8) · [stahura/game-dev-skills](../sources.md#r35)
