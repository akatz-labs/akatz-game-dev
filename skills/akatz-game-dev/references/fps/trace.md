# Hitscan and close cover

Resolve what the player sees and what the barrel can reach.

Update target transforms on the shot tick. Cast from the camera through the chosen spread sample. Take the nearest eligible surface, including cover. Cast a second segment from a muzzle proxy toward that point. A closer blocker intercepts the shot even if the camera can see past it.

Use the world-space barrel proxy for the second pass. The decorative weapon may render with another lens. If the first ray misses, extend it to the playable boundary for the obstruction check. Give moving objects stable target IDs and keep particles and decals out of both queries.

Record impact position, normal, distance and target identity once. Score, target response and impact audio consume that result. Use simplified blockers for expensive scenery only if their edges agree with the visible silhouette.

## Playtest

Crouch behind a low wall and sweep up until the target appears. The wall must still catch the shot until the barrel clears. Repeat along the edge of a rotated crate.

## Try asking

Visualize the sight ray and muzzle segment. Show which collider wins when the player peeks past cover.

## References

[Akatz Labs · Range 04](../sources.md#d6)
