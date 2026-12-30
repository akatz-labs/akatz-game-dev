# Gait, weight and foot planting

Find out whether sliding comes from clip speed, character motion or contact constraints.

Mark heel strike, foot flat, toe off and swing for each foot. Measure cycle distance between successive strikes of the same foot. Speed equals that distance times cycles per second. A 2.4 m stride at 150 steps per minute gives 3 m/s for a two-step cycle. Match playback to measured travel or blend into a shorter stride when speed changes.

Choose root motion or controller displacement as the single translation owner. On moving ground apply support motion exactly once. Transform the root by the inverse deck pose at each sample before differencing positions for gait speed. This removes translation and rotation. At idle the root should stay over the same deck point even through a turn. Fix carriage before compensating with IK.

During stance latch the contact in the support's local coordinates, then use IK to align the sole. Solve pelvis height within leg reach and keep a stable knee pole. Fade the lock before toe off and let hip-driven FK carry the recovery. Preserve the pivot at the toe during roll.

Shift the pelvis over the support leg. Counter-rotate the chest, stabilize gaze and let shoulder motion lead elbow and wrist. Test acceleration and stopping separately from a steady run.

## Playtest

Log stance-marker distance from the latched point in support space after the final solve. Use a heel marker only while the heel is down and switch to the toe pivot during roll. Compare maximum drift per step to foot length. Replay on a slope, moving lift, sharp turn and hard stop. Check toe clearance, wrist limits and seam velocity.

## Try asking

Fix the planted foot on the ferry. Plot support-relative heel drift and show the stop from the side and front.

## References

[Superior (@andreysuperior)](../sources.md#p3) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [Tencent-Hunyuan/HY-Motion-1.0](../sources.md#r29)
