# Camera kick, shake and finisher slow motion

Show where force traveled while keeping targets visible and controls predictable.

For a directional kick, project the strike into the view plane. In 2D account for screen Y direction and camera zoom. In 3D take dot products with the camera’s right and up vectors. Let a nearly head-on strike produce little lateral kick instead of amplifying a tiny projected vector. Return smoothly to the original framing.

Keep a decaying shake separate from the directional kick. Start it on strong confirmed contacts. Apply both to the rendered camera after normal follow and collision. Use the stable aim camera for targeting and keep the reticle consistent with the resolved shot. Provide independent strength and reduced-motion settings.

Reserve slow motion for a confirmed decisive outcome. Use a real-time envelope so a slowed clock can never strand the effect. Release only this effect’s time modifier on completion, skip, death or reload. Preserve pause and other active modifiers. Keep essential inputs and UI predictable. In shared simulations, use a local presentation effect or replay unless the game synchronizes a time change.

## Playtest

Test left, right and straight toward camera. Compare aim rays with effects on and off. Trigger a finisher while paused, skip it, then retry. Confirm no lingering clock change, camera drift or duplicated reward.

## Try asking

Give the last strike a directional kick and a brief slowdown. Show the same sequence with reduced motion and test a restart during the finish.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Justin Ankrom (@jankrom123)](../sources.md#p2)
