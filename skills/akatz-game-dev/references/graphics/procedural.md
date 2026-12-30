# Procedural textures with MapSynth

Keep gravel sharp underfoot and break up repeated stains along a wall using a few shared tiles.

Pick one measured surface. Keep its photo scan for broad color and identifiable features. Use MapSynth to grow a complementary tile from a preset such as rocky_gravel or sandstone_cracks. Save the generator revision, preset file, seed, output resolution and intended width in metres. For a different seed, edit the seed field in a copy of the preset before running the preset command.

For a browser build, bake ahead of time. Range 04 stores tangent-space normal X and Y in red and green, centered tone variation in blue and roughness in alpha. Sample this as linear data with repeat wrapping, mipmaps and straight alpha. Keep the scan’s color map in sRGB. Add the fine slopes to the base normal in the same tangent frame and normalize before lighting. Leave the collision surface unchanged.

Choose independent repeat lengths for the scan and the detail. A 512-pixel tile covering 0.91 metres supplies about 563 texels per metre. Moving a UV origin changes the pattern without another texture allocation. Change phase at construction joints. Carry the same coordinates through contiguous painted areas so the aggregate stays aligned.

## Playtest

Capture the same crouched, standing and grazing views with detail off and on. Walk backward and watch for crawling highlights, repeating landmarks and paint that slides. Compare transfer bytes, texture allocations and frame time on target hardware. Block a detail request and confirm the base material stays playable.

## Try asking

Add a seeded gravel layer to this lane. Match the scale of the existing stones, keep the distance lines readable and show the same camera positions before and after.

## References

[xirtus/Mapsynth](../sources.md#r37) · [Range 04](../sources.md#d6) · [Three.js](../sources.md#r1)
