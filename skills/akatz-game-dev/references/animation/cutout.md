# 2D skeletal animation

Make a layered drawing survive bends, mirroring and export.

Separate near and far limbs and paint overlap into hidden areas. Put pivots on joints, then test silhouette poses before subdividing meshes. Add deformation where a rigid hinge exposes a gap. Anchor the supporting foot while the pelvis moves.

Keep hand props on sockets. Key draw-order changes where arms cross the torso. Bake unsupported constraints to keys for the target runtime and preserve event times and atlas padding.

## Playtest

Compare authoring and engine frames at contact, deepest bend and hand crossover. Mirror the sprite, inspect scaled edges and count footstep events across a seam.

## Try asking

Build a side-view vault. Check elbow gaps and hand contact against the ledge in the exported runtime.

## References

[jaisurya-dev-art/rigby2d](../sources.md#r30) · [Superior (@andreysuperior)](../sources.md#p3)
