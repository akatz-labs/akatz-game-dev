# Checkpoints, near misses and ghosts

Cut repeated setup while preserving the decision that caused a loss.

Place the restart before the meaningful input with enough space to read the obstacle. Store a reset contract for seed, avatar, enemies, timers, inventory, camera, queued inputs, particles, sounds and event subscriptions. Keep permanent progress separate. Reuse loaded resources where possible.

Show an honest near miss using a measured distance, time delta or remaining objective. For a ghost, save course version, clock, transforms and discrete events. Interpolate poses between samples. Use input-only replay only when deterministic replay is proven. Keep the ghost out of physics and scoring.

## Playtest

Measure failure-to-control time including fades and inherited input locks. Retry after dying mid-air, during a transition and on a pickup. Verify the ghost splits match recorded times and a changed track invalidates stale comparisons.

## Try asking

Place a checkpoint before the wall run. Show lost time against a non-colliding ghost and prove repeated resets leave no extra enemies.

## References

[Gogna (@gognaa)](../sources.md#p4) · [Jessica Daniels (@jessica74087045)](../sources.md#p5)
