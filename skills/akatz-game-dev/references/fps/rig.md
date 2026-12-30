# Weapon sockets and reload animation

Keep the support hand attached as the weapon rotates and the magazine moves.

Build a shoulder, wrist and grip hierarchy with named sockets for the sight, handguard, magazine and muzzle. Parent rigid parts to the receiver. Keep magazine and hands independently addressable. In a skinned rig, solve elbows toward stable pole targets after applying weapon sway.

Key the reload in normalized time. The Kestrel rig in Range 04 starts magazine travel at 0.35 s and seats it at 1.15 s in a 1.65 s source clip. Use 0.35 / 1.65 and 1.15 / 1.65 as normalized markers. Crossfade the last round into an automatic reload so a state change cannot swallow the flash. Blend the grip back onto the guard before firing resumes. Trigger each sound on crossing its marker, including when a frame skips over it.

For the close camera, spend detail on knuckles, cuff silhouette, sight edges, fasteners and material response. Inspect what the player actually sees during tilt. A fixed screenshot can hide a disconnected wrist.

## Playtest

Scrub the extraction and insertion from both hip and aimed starts. Double the reload duration and confirm the hand follows the magazine and the ammo update still fires once.

## Try asking

Add debug markers for both hands, the magazine and the grip. Show contact errors during the fastest reload at a narrow field of view.

## References

[Akatz Labs · Range 04](../sources.md#d6) · [Nice Labs · Kestrel](../sources.md#d8) · [Reload showcase](../sources.md#p13) · [Reload comparison](../sources.md#p14)
