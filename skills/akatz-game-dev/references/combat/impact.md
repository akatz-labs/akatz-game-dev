# Hitstop, flash, deformation and audio

Make contact feel heavy without changing damage, aim or collision.

Build feedback around one resolved event. Play the swing sound when the weapon accelerates. A miss ends there. A block gets a material-specific clack. A damaging hit gets a crisp attack transient at contact, a body sound and, for a heavy blow, a low accent. Compare levels in a busy fight before adding another layer.

For hitstop, hold the affected combatants’ move clocks and poses for a short authored duration. Three ticks at 60 Hz last 50 ms regardless of display rate. Use a clock that still advances to end the hold. Keep UI and input sampling live. Avoid replaying damage on the frozen pose or serially adding a full pause for every target struck by one sweep.

Give the target a brief local impact flash that returns to its underlying palette. Keep changes per instance so identical enemies do not all flash. Use a silhouette or recoil cue when flashes are reduced. Preserve other state colors, including poison or shielding.

For squash and stretch, compress the visual along the impact axis and restore it around a stable anchor. In 2D a scale factor s along the blow and 1/s across it preserves area. In 3D two perpendicular factors of 1/√s preserve volume. Use a positive s near one. For rigid armor, favor a recoil pose. Leave physics shapes and gameplay sockets unchanged.

## Playtest

Compare misses, blocks, light hits and finishers at different display rates. Check the freeze duration, sound onset and restored material after interruption. With effects off, verify identical contact counts and health.

## Try asking

Make my heavy strike feel stronger than a jab. Compare the audio layers and hitstop one at a time, then verify the hitbox stays fixed through recoil.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [KilledByAPixel/ZzFX](../sources.md#r17) · [chr15m/jsfxr](../sources.md#r33)
