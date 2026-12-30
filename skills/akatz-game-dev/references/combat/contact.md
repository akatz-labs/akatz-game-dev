# Hitboxes, weapon trails and sparks

Trace the damaging part of a swing and put the contact cue where it actually lands.

Separate attack geometry from the defender’s hurtbox. Sample weapon base and tip across the active interval. Sweep between samples so a fast blade cannot tunnel between ticks. For a large rotation, subdivide along the arc until a thin target at its outer edge is detected. Clip the first and last sweep to the active interval so windup and recovery stay harmless.

In a side view, use a swept segment with thickness in gameplay coordinates. Mirror the local points with the fighter. In a belt scroller, also test lane depth. In 3D, sweep a capsule or a series of overlapping shapes along the sockets’ path. Reject contacts behind a nearer blocking surface. Check height and depth from a second view before increasing reach.

Resolve the earliest valid contact for each defender. Deduplicate by attack instance, intended strike and target so several hurtboxes cannot award several hits. Record the point, normal, strike direction, material and outcome. Use a separate strike ID for a deliberately repeated blow.

Build a fading trail from the same samples. Start a fresh strip after a teleport or cancel. Emit hit sparks from the resolved point, fanning along the swing or reflecting off armor. Compare the visible edge with debug geometry before trying a small, consistent contact margin. Leave clear misses intact.

## Playtest

Replay a grazing hit, a clean miss, a blade crossing a thin target, two overlapping foes and a target behind cover. Check sparks against contact points, counts per target and reach with the trail hidden.

## Try asking

My slash looks like it connects but often misses. Overlay the sweep, hurtboxes and first contact. Check for tunneling before changing the reach.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Jessica Daniels (@jessica74087045)](../sources.md#p5) · [dimforge/rapier](../sources.md#r14)
