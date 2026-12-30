# Jump timing and dash resets

Distinguish a late press after leaving a ledge from an early press before landing.

Store a press edge with an expiry on the simulation clock. Track the last walkable support and a jump entitlement. Walking off grants a short grace interval called coyote time. Jumping consumes the entitlement and clears grace immediately. Ignore lingering ground contacts until separation and a real landing. Reset stale presses on focus loss.

At each fixed step, expire old presses, determine support, restore entitlement on landing and consume one pending press if entitled and grounded or within grace. A held key never creates repeated edges. Buffering through landing should launch on the first valid tick. Handle a release before landing consistently with a tap.

Choose height H and time to apex T. With positive up, launch speed is 2H/T and downward acceleration magnitude is 2H/T². Reduce remaining upward speed on release for a short hop. Tune descent independently and remeasure reachable gaps. Restore dash on confirmed ground or an explicit refill, with a visual cue. Brushing a wall should follow the designed wall rule.

## Playtest

Replay presses just inside and outside both windows. Check jump then mash, held input, one-tick floor flicker, low ceiling and dash against a wall. Log launch count and landing position at different render rates.

## Try asking

Make a late ledge jump and an early landing jump work once each. Include a test that used to allow an accidental second jump.

## References

[Jessica Daniels (@jessica74087045)](../sources.md#p5) · [Glenn Fiedler](../sources.md#d5)
