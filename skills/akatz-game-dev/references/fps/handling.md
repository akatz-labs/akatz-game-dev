# Fire cadence and sprint recovery

Find the first tick on which a shot is allowed.

Trace trigger down, sprint exit, ready time, shot, empty magazine and reload completion on one simulation clock. Decide what wins when inputs overlap. In Range 04 a held trigger interrupts sprint and fires when ready. A tap released during the wait expires. Show the waiting state in the HUD so a player can tell it from an empty magazine.

Convert rounds per minute to an interval in seconds with 60 / RPM. At 750 RPM that gives 80 ms. Carry the fractional remainder between shots during sustained fire. After an idle period, schedule the next interval from the new shot to avoid paying back missed shots. Use reload progress for the magazine and sound cues.

As an initial experiment, use a 165 ms sprint exit and 185 ms aim transition. Try changing only the former by 40 ms. These are design choices in the Classic profile. Judge the difference with a moving start and the same target distance.

## Playtest

Hold fire for one second with a full magazine at 30, 60 and 144 rendered frames per second. Expect 13 shots at 750 RPM with an immediate first shot. Repeat from sprint and log the delay.

## Try asking

Show me a timeline of the last sprint frame, first legal shot and first visible flash. Fix any difference in cadence across refresh rates.

## References

[Akatz Labs · Range 04](../sources.md#d6) · [Glenn Fiedler](../sources.md#d5)
