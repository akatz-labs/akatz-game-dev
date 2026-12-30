# Aim down sights and zoom

Put the sight, projected aim ray and reticle on one axis.

Place an optical socket in weapon space at the center of the glass. At full aim align its forward axis to the camera and remove hip sway from that transform. Use separate world and weapon lenses if the receiver would otherwise stretch near screen edges. Clear only depth between the passes.

Drive zoom from one reversible aim fraction. For vertical field of view F and magnification m use 2 × atan(tan(F / 2) / m), with angles in radians. Interpolate m from 1 to the chosen setting. Divide angular mouse gain by the current m as a first approximation for constant movement near screen center.

Retain the fraction when the button reverses mid-transition. Keep the dot visible against both sky and shadow. If the housing moves during a shot, check whether the dot still sits on glass. Reduce cosmetic kick before moving the shot ray.

## Playtest

Aim at the center of a distant ring, then enter and exit sights without moving the mouse. Check screen center, actual impact and glass bounds at both wide and portrait aspect ratios.

## Try asking

Make aiming reversible halfway through a zoom. Add an overlay showing the projected sight socket and the ray intersection.

## References

[Akatz Labs · Range 04](../sources.md#d6) · [Burst reference](../sources.md#p15)
