# Recoil, spread and recovery

Separate where the next shot lands from how hard the current one looks.

Resolve a shot from the pre-kick aim. Then add vertical displacement and a lateral impulse to the camera offset. Decay only this offset so compensating mouse input survives recovery. In Range 04 the residual fraction after t seconds is exp(−9t) in Classic. At 0.25 seconds about 11 percent remains.

Give the receiver a shorter kick and roll. Let the player reduce that motion independently. If lowering weapon motion tightens the group, the cosmetic transform has leaked into the ray calculation.

Define spread as a cone half-angle. For a uniform disk at unit depth sample a random angle and radius tan(spread) × sqrt(random). Include movement and recent-fire bloom once each. Give the first settled aimed shot a predictable center. In a test harness, use the same random stream per subsystem for every comparison.

## Playtest

Fire a burst into a blank wall. Plot camera displacement and impacts separately. Repeat with weapon motion at zero and compare the group with the same seed.

## Try asking

Separate cosmetic kick from aim displacement. Show the first shot and the time to recover to ten percent of peak displacement.

## References

[Akatz Labs · Range 04](../sources.md#d6) · [Glenn Fiedler](../sources.md#d5)
