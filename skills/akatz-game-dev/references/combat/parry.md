# Enemy telegraphs and perfect parries

Give a precise defense a distinct outcome and a counter the player can actually land.

Anchor defense to the incoming move’s first valid contact with this target. Compare the time since the defense press with the authored parry interval on the same simulation clock. Evaluate guard direction and attack eligibility before granting a deflection. An early held guard can block normally, a well-timed press can parry and a late press leaves the hit intact. Resolve only one outcome.

In a side view check the attacker’s side against committed facing and define cross-ups. In 3D compare the direction from defender to threat with the guard cone in world space. Telegraph overheads, rear threats and unblockable moves through pose or sound, even when the weapon is foreshortened.

On success, suppress ordinary damage feedback. Give a recognizable deflection sound, recoil and brief contact hold. Mark the strike resolved so staying inside the volume cannot retrigger it. Open the counter window when control returns. Compare counter startup and travel with the remaining stagger time at maximum parry distance.

## Playtest

Sweep defense inputs across both timing boundaries. Include an early held guard, a rear attack and a multi-strike attack. Verify one outcome per strike and a reachable counter with flashes disabled.

## Try asking

Turn a perfectly timed guard into a counter opportunity. Show how the same attack resolves on early, precise and late presses at the edge of reach.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Jessica Daniels (@jessica74087045)](../sources.md#p5)
