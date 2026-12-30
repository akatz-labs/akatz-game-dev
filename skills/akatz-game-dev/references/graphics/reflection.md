# Water and planar reflections

Choose a reflection method by what the player must see beyond the screen edge.

Use a probe for distant rough surfaces. Screen-space reflections can reuse visible detail but lose objects off camera. A broad calm plane that must reflect an unseen tower warrants a mirrored view if a second render fits.

Mirror camera position and orientation around the geometric plane. Clip the reflected scene against the plane, exclude the reflector from its own pass and restore renderer state. Sample the projected texture with small normal-driven offsets and blend toward stronger reflection at grazing angles. Reject invalid UVs near the edge. Keep refraction and reflected geometry distinct.

For a busy harbor, measure the second view separately. Try reducing target resolution and omitting tiny props before lowering the main view. Check backend support. Three.js Reflector targets WebGL and its documentation points WebGPU users to a different path.

## Playtest

Pan until the tower leaves the main view. Watch the reflection, shoreline and bottom of the frame. Disable ripple distortion to isolate projection errors. Compare the moving route’s frame times.

## Try asking

Keep the lighthouse reflected when I look down at the water. Compare a probe and a mirrored camera on this device.

## References

[Mike Yan (@mikewty)](../sources.md#p1) · [Three.js Reflector](../sources.md#d4) · [patriciogonzalezvivo/lygia](../sources.md#r11)
