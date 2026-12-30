# Focus and post-processing

Reserve shallow focus for shots where the game can name the subject.

Choose the subject’s eyes or an interaction anchor. Use forward camera-space depth for a flat focal plane and match depth reconstruction to the renderer. Smooth target changes, reset on a cut and decide what happens when the subject is occluded.

Keep exposure fixed while checking highlight rolloff. Combine HDR effects in their expected space, tone map once, then encode for display once. Render the crisp HUD outside scene blur. In a post stack compare the bare scene and each newly enabled pass.

## Playtest

Track a face behind railings and cut to a playable chase. Check hair halos, focal hunting, doubled gamma and objective text. Repeat with reduced camera effects.

## Try asking

Sharpen the speaker’s eyes during dialogue and release focus as control returns. Keep nearby railings from bleeding into the face.

## References

[Mike Yan (@mikewty)](../sources.md#p1) · [Justin Ankrom (@jankrom123)](../sources.md#p2) · [pmndrs/postprocessing](../sources.md#r10)
