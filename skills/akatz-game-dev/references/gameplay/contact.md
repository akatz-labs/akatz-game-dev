# Collision, pickups and forgiveness

Make the simulated contact agree with what players believe they touched.

Separate movement collider, damage hurtbox and pickup sensor. Fit danger to the solid core of the silhouette. Use debug shapes over the exact rendered frame, including interpolated poses. For fast objects compare displacement per step to obstacle thickness and use a sweep or continuous detection where needed.

For pickup attraction, enter a candidate state in range, verify eligibility and line of travel, then ease toward the collector. Resolve ownership once on contact and retire the sensor. Route a full inventory to a visible rejection instead of a disappearing item.

Run physics on a stable step. Queue timestamped actions and interpolate only presentation. After a suspended tab, resynchronize time deliberately so queued input cannot simulate a surprise burst.

## Playtest

Fire a grazing shot and a center hit at game speed. Dash past adjacent pickups with a full and empty bag. Replay two collectors entering on the same tick and verify one award.

## Try asking

Make near misses read as fair. Overlay hurtboxes on the collision tick and show how the fastest projectile crosses a thin wall.

## References

[Jessica Daniels (@jessica74087045)](../sources.md#p5) · [dimforge/rapier](../sources.md#r14) · [Glenn Fiedler](../sources.md#d5)
