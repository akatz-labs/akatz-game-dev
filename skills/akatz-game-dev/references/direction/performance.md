# Moving-route performance tests

Find the expensive frame the player actually encounters.

Record build, device, display mode, internal resolution, quality, seed, camera path, simulation rate and input replay. Separate cold startup, shader compilation and steady play. Traverse a busy turn, a transparent effect, combat, a door transition and a retry. Repeat the route after warming.

Convert a chosen refresh target to milliseconds with 1000 / Hz. Compare median, 95th and 99th percentile frame intervals and the slowest clusters. Capture CPU and GPU tracks where available. Present intervals include scheduling and are not a GPU timer. Inspect memory after repeated cycles.

Change one cause at a time. Lower internal resolution for a fill-rate probe, disable shadows for a light-pass probe or freeze AI for a simulation probe. Check draw calls, overdraw, allocation spikes and streaming stalls against the same timestamps. Restore the intended quality before claiming success.

## Playtest

Repeat the route in the target build with normal controls. Record before and after timing, visual cost and any regression in responsiveness. Label emulator or headless results explicitly. A static screenshot cannot validate motion or sound.

## Try asking

Profile the turn into the market and the first explosion. Separate a cold shader stall from steady transparent overdraw and show the effect of one fix.

## References

[Justin Ankrom (@jankrom123)](../sources.md#p2) · [Riley Stahura (@riley_stahura)](../sources.md#p8) · [Glenn Fiedler](../sources.md#d5) · [stahura/game-dev-skills](../sources.md#r35)
