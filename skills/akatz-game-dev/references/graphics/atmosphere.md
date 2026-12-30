# Volumetric light and aerial perspective

Keep nearby threats crisp while distant silhouettes recede into haze.

Use view distance in consistent world units. For homogeneous haze start with transmittance T = exp(−density × distance). Mix linear scene radiance times T with the air color times (1 − T). Pick density from a landmark whose desired remaining contrast is known. For half contrast at 100 m, use ln(2)/100 per metre.

For shafts, integrate illuminated scattering along the ray up to opaque depth. Sample shadow visibility so a roof can interrupt a beam. Evaluate a lower resolution buffer with depth-aware reconstruction. Reproject only where history is valid and clear it on cuts. A camera-facing glow alone cannot pass an occlusion test.

When GPU time is tight, keep the distance cue and reserve shafts for the important volume. Check whether transparent sprites and the sky already receive fog before adding a second pass.

## Playtest

Cross a sun beam, shut a door and swing the camera past a post. Check for light through walls, bright fringes, ghost trails and loss of enemy contrast. Report the incremental GPU time.

## Try asking

Separate the bridge, forest and mountains with haze. Keep the sentry readable and show that a passing roof blocks the shaft.

## References

[Mike Yan (@mikewty)](../sources.md#p1) · [patriciogonzalezvivo/lygia](../sources.md#r11) · [pmndrs/postprocessing](../sources.md#r10)
