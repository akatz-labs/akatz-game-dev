# Strafing and input transitions

Preserve the player’s intended direction as posture and input change.

Normalize diagonal movement and rotate it by yaw only. Approach the desired horizontal velocity with a time-based response. Use actual distance traveled for stride phase, then scale bob down as the player aims. Keep visual head motion adjustable without changing jump height or collision.

Separate key state, mouse deltas and touch pointers. Consume a mouse delta once even when a frame contains several simulation steps. Track each mouse button so holding aim never suppresses fire. On focus loss, pointer unlock or panel open, clear held actions and movement together.

On touch, assign the stick, look region and fire button independent pointer IDs. Capture each until release or cancellation. Keep a visible way to restart the drill when a keyboard is absent.

## Playtest

Hold aim and fire, release just fire, then switch tabs. Return and verify that the weapon is quiet and the player stationary. Time a diagonal crossing against a straight run of equal distance.

## Try asking

Trace movement and firing across a pointer lock change. Reproduce and fix the stuck trigger without dropping the second mouse button.

## References

[Akatz Labs · Range 04](../sources.md#d6)
