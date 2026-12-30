# Skeletons, retargeting and loop repair

Separate a bad source clip from a bind-pose or skinning error.

Pose the target without imported motion. Inspect rest transforms, bone axes, mirrored rolls, units, root orientation and weights at elbows, wrists, fingers and accessories. Check that the neutral skin reproduces the source. Auto-rig output is a starting skeleton and weight field.

Map anatomical roles, align rest frames and transfer local rotation deltas through the basis change. Scale root displacement by leg length when appropriate. Compare the unconstrained pose before adding foot IK or fixing the grip. A two-handed tool needs one controlling hand and a target on the tool for the other.

For a loop, align equivalent contacts and remove net travel only for an in-place export. Compare the last sampled pose to the next cycle including its accumulated root offset. Use the shortest quaternion arc. Check angular speed as well as position across the seam and remove a duplicate held endpoint.

## Playtest

Sample every joint after export. Flag limit excursions and angular-speed outliers relative to neighboring samples. Inspect flagged wrists in slow motion, then watch repeated loops at normal speed with the weapon attached.

## Try asking

Retarget this run to the taller rig. Overlay the rest poses and find the worst angular discontinuity before smoothing anything.

## References

[Superior (@andreysuperior)](../sources.md#p3) · [VAST-AI-Research/UniRig](../sources.md#r28) · [Tencent-Hunyuan/HY-Motion-1.0](../sources.md#r29) · [ahujasid/mcp-for-blender](../sources.md#r26)
