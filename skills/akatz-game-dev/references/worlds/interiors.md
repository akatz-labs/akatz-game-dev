# City windows and implied rooms

Spend geometry where a player can enter and use parallax for inaccessible windows.

Sort facades into silhouettes, visible windows and reachable rooms. Use a stable lit-window mask at distance. For closer panes, transform a camera-to-window ray into facade space. Use window-local UV as the entry point on a unit box and trace inward to the first positive exit along X, Y or depth. Handle nearly parallel axes without division by zero.

Use the exit face and coordinates to sample a room atlas or cubemap. Pick orientation and furnishing by building, floor and room ID so adjoining panes agree. Keep mullions, weathering and glass reflection on the front surface. Add padding to atlas tiles to avoid mip bleed.

Crossfade toward actual geometry before the player can enter, see around a corner or require accurate occlusion. A parallax shader cannot support a walkable room. Measure fragment cost on a facade filling the screen.

## Playtest

Strafe, approach an edge and look up from street level. Freeze the seed, toggle day and night and check for sliding furniture, flipped ceilings, random changes or an exposed depth transition.

## Try asking

Give these towers varied rooms without modeling every floor. Mark the shop doors that still need real interiors.

## References

[Andy (@andrew_dizenzo)](../sources.md#p6) · [patriciogonzalezvivo/lygia](../sources.md#r11)
