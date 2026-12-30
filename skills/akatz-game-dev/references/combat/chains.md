# Input buffering, cancels and combo escalation

Let an early press start the next legal move while preserving the cost of a miss.

Record each press edge with its action, time and originating move. Keep an explicit expiry. Use the same clock for lifetime and eligibility, and specify whether it pauses during hitstop. Continue sampling inputs during a hold. On the first eligible tick, select a valid transition, consume the press once and close the previous attack’s damage window. Clear invalidated intentions on stagger, reset and loss of control.

Write transition rules per move and outcome. For example, a confirmed opener can cancel into dodge during early recovery. A blocked opener can return to guard, while a whiff must settle. For competing presses choose a consistent priority and discard the losing request if it no longer makes sense. Holding a button should repeat only when the move explicitly supports it.

Give each link a job. A tap establishes contact, a stepping follow-up maintains range and a finisher creates space. Increase commitment, reaction and sound together. Keep the opening hit useful on its own. On timeout, reset the chain to its opener.

In 2D check facing flips between presses. In 3D decide when a buffered follow-up samples aim or lock-on. If the target disappears, resolve the chosen fallback instead of snapping toward an unrelated foe.

## Playtest

Press just before, at and after the cancel window on hit, block and miss. Log press ID, expiry, outcome and consumed tick. Hold attack, interrupt a buffered move and let the chain lapse. Verify no delayed strike leaks into the next encounter.

## Try asking

Build a three-hit chain that rewards early input. Let me dodge out of a landed opener, keep a missed opener punishable and show the event trace.

## References

[Jessica Daniels · Combat notes](../sources.md#p12) · [Gogna (@gognaa)](../sources.md#p4) · [Jessica Daniels (@jessica74087045)](../sources.md#p5)
