# Animated Gaussian splats

Decide when an illustrated performance needs spatial playback and random access.

A flat clip may cover a locked camera. For limited parallax or relighting, test a short sequence of fitted splat drawings. Keep source frames, drawing durations, camera calibration, depth convention and a separate gameplay proxy. A single-view relief cannot reveal an unseen back.

Adjacent drawings can reorder or split splats. Compare independent spatial coding with inter-drawing prediction using the same fitted records. WindSplat stores reconstruction data and seek information. Lossless here applies to the encoded records, while fitting the original image is a separate approximation.

Measure stream bytes including index, peak decode memory, cold seek and continuous playback. Decode away from the render loop where supported. Verify decoder layout before sending buffers to a renderer such as Spark. Generic splat support does not imply WSP support.

## Playtest

Seek backward into a held pose and across a cut. Compare reconstructed records byte for byte in order, verify displayed durations against audio, then inspect disocclusion from both extremes of the intended camera arc.

## Try asking

Compare independent drawings and WindSplat on this short sequence. Include seek latency, preserved holds and the first camera angle that breaks the illusion.

## References

[After The Wind (@afterthewinddev)](../sources.md#p10) · [waltwildwest/wind-splat](../sources.md#r36) · [sparkjsdev/spark](../sources.md#r9)
