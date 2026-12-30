# Knockback, hitstun and stagger

Decide separately how far a hit moves the defender and which actions it interrupts.

Knockback changes position. Hitstun temporarily removes specific actions. A stagger can also interrupt an attack. Resolve these independently per move and target. An armored foe might slide while finishing a swing. On a real interruption, close outstanding damage shapes, release attack slots, clear invalid inputs and show a recoil pose.

Choose an impulse or a controlled displacement through the existing movement solver. Apply it once when movement resumes after a hit hold. Use the move’s force direction rather than a camera-facing normal. Keep light attacks inside the next link’s range. Reserve dramatic separation for a launcher or a finisher.

In 2D constrain force to the movement plane and make lift intentional. In 3D project a grounded push onto the floor tangent, handle near-zero projections and sweep against the world. Stop or slide at obstacles according to the move. Avoid stacking animation displacement on a physics impulse.

Compare the earliest next contact with the defender’s first actionable tick. If a repeatable jab always lands first, the defender may never regain control. Try more attacker recovery, separation, or a clearly signaled resistance state. Preserve intended finite combos.

## Playtest

Try the chain in open space, on a slope and against a corner where pushback disappears. Repeat against an armored target. Log displacement, interrupt state and the first tick a defensive input succeeds.

## Try asking

Make the last blow push an enemy away without breaking the first two hits. Prove the corner case cannot trap a defender in endless stun.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [dimforge/rapier](../sources.md#r14)
