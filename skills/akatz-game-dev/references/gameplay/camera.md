# Camera, aim and touch

Show the next hazard early without pulling the reticle away from the player's intent.

Separate the follow anchor, look target and collision-adjusted camera. Derive a look-ahead offset from sustained travel or explicit look input. Smooth with a time-based fraction such as 1 − exp(−dt/τ). Recenter through a reversal. Sweep toward the desired camera position, pull in on obstruction and ease out when clear.

Convert a virtual stick to the same action vector as a physical stick. Apply a radial dead zone, rescale the remaining magnitude and cancel on pointer loss. Keep pointer IDs independent so looking cannot release movement. Respect safe areas and offer a reduced-motion option.

For optional bullet magnetism, rank visible candidates inside an aim cone by angular error. Keep the intended target stable when candidates tie. Check line of sight from the muzzle as well as the camera. Draw tracers along the resolved shot and allow unassisted input.

## Playtest

Sprint toward an edge, reverse, hug a corner and aim between overlapping targets behind cover. Repeat with two thumbs and a cancelled pointer. Confirm no stuck movement, hidden hits or involuntary target switch.

## Try asking

Give me enough look-ahead to see the next landing. Test rapid reversal and aiming beside a wall on touch and mouse.

## References

[Jessica Daniels (@jessica74087045)](../sources.md#p5) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [yomotsu/camera-controls](../sources.md#r15) · [yoannmoinet/nipplejs](../sources.md#r16)
