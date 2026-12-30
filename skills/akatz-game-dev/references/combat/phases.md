# Anticipation, active frames and follow-through

Make the pose tell players when the move becomes dangerous and when they can answer.

Start the windup on the input tick. Give a jab a small shoulder draw and let a charged strike shift the attacker’s weight. For enemy telegraphs, give moves with different answers distinct silhouettes before the player must decide. Once committed, lock the promised direction or clearly signal continued tracking.

Author timing on the move’s simulation clock. For example, at 60 ticks per second a sweep could prepare on ticks 0–5, deal damage on 6–8 and recover on 9–16. Test contact only while 6 ≤ moveTick < 9. A hit at tick 8 still belongs to this attack. Keep the weapon moving through its arc after the last damaging tick and settle into a pose that leaves a real opening.

In 2D, align the first dangerous sprite and its attack shape on the same tick, including when mirrored. In 3D, inspect the silhouette from behind the player and from the flank. Check whether root motion extends reach after the target can no longer dodge. Drive both views from the same phase data so an animation blend cannot extend damage.

## Playtest

Step through ticks 5, 6, 8 and 9 with an overlapping target, resetting between trials. Expect miss, hit, hit and miss. Repeat in continuous contact for one total hit. At play speed, ask a fresh player to call the strike and punish its recovery.

## Try asking

Give the guard a quick thrust and a heavy sweep. Show when I can tell them apart and the first safe moment to counter each.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Jessica Daniels (@jessica74087045)](../sources.md#p5)
