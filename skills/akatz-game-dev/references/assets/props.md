# Modeling, textures and export

Turn source meshes into reusable, editable props with predictable scale and cost.

Specify dimensions, silhouette, pivot, interaction point, intended views and smallest visible detail. For image-to-3D, examine unseen sides and concavities before building around the result. Keep high-detail source, editable cleanup and runtime derivative separate.

In the authoring tool check manifold needs, normals, transforms, UV seams and material slots. Bake detail into maps where silhouette permits. Build lower-detail variants and a simple collision proxy. Put a rotating door origin on the hinge. Preserve skeleton hierarchy for skinned props.

Record each import's stable ID, source, scale conversion, axes, texture packing and engine settings. Reimport to a clean scene and compare the same prop beside a player and under a neutral light. Batch only after a round trip succeeds.

## Playtest

Rotate, mirror and instance the exported asset. Verify hand socket, doorway clearance, silhouette transitions, shadows and texture memory. Reimport a revision and check placed instances still refer to the right object.

## Try asking

Take one ornate lamp from source to runtime. Verify socket height, worn brass, collision bounds and the distant silhouette.

## References

[ahujasid/mcp-for-blender](../sources.md#r26) · [microsoft/TRELLIS.2](../sources.md#r27) · [RodZill4/material-maker](../sources.md#r31) · [VAST-AI-Research/UniRig](../sources.md#r28)
