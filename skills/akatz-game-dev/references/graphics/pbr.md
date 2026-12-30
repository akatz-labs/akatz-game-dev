# Physically based materials

Make wet slate, painted steel and worn timber respond differently under one light.

Assign real scale from a known feature such as a plank. Decode color textures as color and keep roughness, metallic, AO and normal data linear. Inspect the importer’s channel order, tangent basis and normal Y convention. In a glTF metallic-roughness map, G carries roughness and B metalness. Confirm any packed AO binding separately.

Separate exposed metal from dielectric paint with masks. Let wear follow handles, edges and runoff. Vary roughness across broad patches before adding micro detail. Wet porous stone usually darkens and reflects in a tighter lobe. It stays dielectric.

Move a broad white light across a sphere, a plane and the imported mesh. If dents invert, check tangents and channel orientation. If painted surfaces look like chrome, inspect the metal mask and environment intensity before altering exposure.

## Playtest

Inspect grazing and front views under neutral lighting and in the game. Walk backward to check mip shimmer, tiling and lost surface identity. Compare the compressed map against its source.

## Try asking

Make the rain collect between paving stones. Hold the sky fixed and show roughness, normal and final views at walking distance.

## References

[Mike Yan (@mikewty)](../sources.md#p1) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [RodZill4/material-maker](../sources.md#r31) · [mrdoob/three.js](../sources.md#r1)
