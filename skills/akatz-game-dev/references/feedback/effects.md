# Readable VFX and fluid motion

Give anticipation, contact and aftermath different shapes and lifetimes.

At player distance, block the affected area with a stable warning shape. Align the contact burst to the collision normal and keep residues dimmer than live danger. Preserve a distinct edge in grayscale. Use the contact event as input and keep hit resolution in simulation.

For procedural effects, allocate once, update in seconds, stop emitters and dispose owned resources on teardown. For interactive smoke, inject motion and dye into separate fields, advect through ping-pong buffers and check pressure projection. Compare a lower resolution simulation with a sprite on the same path.

## Playtest

Profile transparent overdraw when the camera enters the effect. Repeatedly restart the encounter and inspect live emitters, render targets and frame time. Repeat with reduced effects and verify the danger area stays clear.

## Try asking

Make a shockwave show the safe dodge direction. Compare its most expensive frame against a simple ring.

## References

[PavelDoGreat/WebGL-Fluid-Simulation](../sources.md#r12) · [00vchannel/00GameDevs-VFX-Library](../sources.md#r13) · [patriciogonzalezvivo/lygia](../sources.md#r11) · [Justin Ankrom (@jankrom123)](../sources.md#p2)
