import * as T from 'three'
import {
  group,
  mesh,
  box,
  tube,
  rod,
  batch,
  metal,
  paint,
  decal,
  label,
  V,
} from './model.js'

const smooth = (t) => T.MathUtils.smoothstep(t, 0, 1)
const sin = Math.sin
export function rifle(art) {
  // The first-person layer has a fixed lens. The optical axis is local (0, .122, z).
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(53, 1, 0.008, 4)
  scene.environment = art.sky
  scene.environmentIntensity = 0.85
  scene.add(new T.HemisphereLight(0xddeaff, 0xeedabb, 1.45))
  const key = new T.DirectionalLight(0xffd7aa, 3.6)
  key.position.set(2, 4, -2)
  scene.add(key)
  const fill = new T.DirectionalLight(0x9cbade, 1.1)
  fill.position.set(-3, 2, 2)
  scene.add(fill)
  const rig = group(scene),
    body = group(rig)
  const carbon = metal(0x232a30, 0.62, 0.38, { map: art.alloy }),
    rubber = metal(0x14181e, 0.02, 0.84)
  const bronze = metal(0xb7915e, 0.69, 0.36),
    edge = metal(0x737781, 0.8, 0.33),
    vent = metal(0x0b0e12)
  const paintMark = paint(0xf3ac48)
  const worn = metal(0x79818c, 0.54, 0.44, { map: art.alloy })
  const cloth = metal(0xbab59e, 0, 0.95, {
    map: art.grit,
    normalMap: art['grit-n'],
    normalScale: new T.Vector2(0.24, 0.24),
  })
  const block = (m, x, y, z, w, h, d, r = 0.003) =>
    box(body, m, x, y, z, w, h, d, r)
  const barrel = (m, z, r, d) => tube(body, m, 0, 0.007, z, r, d, 'z', 24)
  // Receiver, upper, bolt cover, rail, gas block, vented guard and flash suppressor.
  block(carbon, 0, -0.024, 0.035, 0.087, 0.107, 0.295, 0.012)
  block(worn, 0, 0.018, -0.009, 0.091, 0.055, 0.355, 0.008)
  block(rubber, 0, 0.049, -0.075, 0.064, 0.012, 0.492)
  block(worn, 0, -0.026, 0.19, 0.078, 0.087, 0.19, 0.012)
  block(rubber, 0, -0.05, 0.244, 0.098, 0.088, 0.245, 0.016)
  block(carbon, 0, 0.014, 0.192, 0.063, 0.033, 0.127, 0.009)
  block(edge, 0, 0.025, 0.145, 0.048, 0.009, 0.035)
  for (let i = 0; i < 28; i++)
    block(
      i % 3 === 1 ? worn : carbon,
      0,
      0.058,
      0.138 - i * 0.017,
      0.07,
      0.011,
      0.012,
      0.001,
    )
  barrel(carbon, -0.343, 0.019, 0.33)
  barrel(worn, -0.479, 0.024, 0.076)
  for (let i = 0; i < 4; i++) barrel(rubber, -0.45 - i * 0.016, 0.025, 0.007)
  block(worn, 0, 0.006, -0.263, 0.072, 0.083, 0.228, 0.009)
  for (let s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      block(
        vent,
        s * 0.0365,
        0.02,
        -0.177 - i * 0.022,
        0.003,
        0.016,
        0.015,
        0.001,
      )
      block(
        carbon,
        s * 0.038,
        -0.009,
        -0.177 - i * 0.022,
        0.009,
        0.023,
        0.014,
        0.002,
      )
    }
    block(rubber, s * 0.045, 0.016, -0.086, 0.006, 0.031, 0.123)
    block(edge, s * 0.048, 0.022, -0.086, 0.004, 0.01, 0.105)
    block(worn, s * 0.049, -0.015, 0.044, 0.008, 0.027, 0.17)
    block(carbon, s * 0.048, 0.005, 0.11, 0.015, 0.019, 0.055)
    for (const z of [-0.146, -0.042, 0.06, 0.153]) {
      tube(body, edge, s * 0.05, -0.011, z, 0.008, 0.006, 'x', 12)
      tube(body, vent, s * 0.054, -0.011, z, 0.004, 0.004, 'x', 6)
    }
  }
  // Reflex sight housing, suspended glass, adjustment dials and rear latch.
  block(rubber, 0, 0.071, -0.012, 0.087, 0.02, 0.136)
  block(carbon, 0, 0.084, -0.012, 0.098, 0.02, 0.119)
  block(bronze, 0, 0.076, 0.049, 0.068, 0.006, 0.004, 0.001)
  block(vent, 0, 0.083, 0.05, 0.034, 0.006, 0.004, 0.001)
  for (let s of [-1, 1]) {
    block(worn, s * 0.041, 0.119, -0.035, 0.011, 0.067, 0.036, 0.004)
    block(carbon, s * 0.041, 0.12, -0.011, 0.009, 0.062, 0.015)
    block(edge, s * 0.036, 0.15, -0.035, 0.011, 0.024, 0.036).rotation.z =
      s * 0.72
    tube(body, carbon, s * 0.051, 0.097, -0.013, 0.016, 0.024, 'x', 20)
    tube(body, bronze, s * 0.064, 0.097, -0.013, 0.011, 0.004, 'x', 12)
    tube(body, rubber, s * 0.067, 0.097, -0.013, 0.007, 0.003, 'x', 8)
    tube(body, edge, s * 0.037, 0.085, 0.05, 0.005, 0.008, 'z', 10)
    tube(body, vent, s * 0.037, 0.085, 0.054, 0.002, 0.003, 'z', 6)
  }
  // Recessed controls and protective lip on the rear of the optic.
  block(rubber, 0, 0.095, 0.018, 0.07, 0.002, 0.062, 0.0008)
  for (let i = -4; i <= 4; i++)
    block(carbon, i * 0.007, 0.096, 0.018, 0.003, 0.002, 0.05, 0.0005)
  for (let i = 0; i < 8; i++)
    block(
      vent,
      -0.062,
      0.097 + 0.012 * Math.sin((i * Math.PI) / 4),
      -0.013 + 0.012 * Math.cos((i * Math.PI) / 4),
      0.006,
      0.003,
      0.003,
      0.0005,
    )
  block(worn, 0, 0.158, -0.034, 0.067, 0.009, 0.037)
  block(rubber, 0, 0.155, -0.011, 0.068, 0.006, 0.014)
  block(
    metal(0x51c4d5, 0.3, 0.14, {
      transparent: true,
      opacity: 0.135,
      depthWrite: false,
    }),
    0,
    0.123,
    -0.033,
    0.072,
    0.059,
    0.001,
    0,
  )
  for (let i = -1; i <= 1; i++)
    block(
      paintMark,
      i * 0.007,
      0.083,
      0.053,
      0.003,
      0.007,
      0.001,
      0,
    ).rotation.z = -0.42
  decal(rig, label('A / 04'), -0.051, -0.028, 0.057, 0.054, 0.013, -Math.PI / 2)
  block(rubber, 0, -0.119, 0.089, 0.052, 0.118, 0.069, 0.01).rotation.x = -0.25
  block(carbon, 0, -0.067, -0.066, 0.062, 0.058, 0.105, 0.009)
  decal(rig, label('EV   •   04', '#c7c3b9'), 0, 0.077, 0.052, 0.029, 0.006, 0)
  const mag = group(rig, 0, -0.145, -0.064)
  box(mag, worn, 0, 0, 0, 0.051, 0.175, 0.091, 0.007)
  box(mag, rubber, 0, -0.08, 0, 0.056, 0.022, 0.096, 0.005)
  for (let side of [-1, 1])
    for (let i = -1; i <= 1; i++)
      box(mag, carbon, side * 0.025, 0, i * 0.021, 0.004, 0.128, 0.012, 0.002)
  batch(body)
  batch(mag)

  // Rigid glove phalanges on the support socket. The forearms run from the
  // wrist sockets toward the shoulders so they don't float during magazine changes.
  function arm(side) {
    const hand = group(rig)
    box(hand, rubber, 0, 0, 0, 0.073, 0.071, 0.104, 0.028)
    box(hand, cloth, side * 0.029, 0.004, 0, 0.028, 0.059, 0.091, 0.012)
    for (let j = 0; j < 4; j++) {
      const z = (j - 1.5) * 0.022
      box(hand, carbon, side * 0.041, 0.014, z, 0.019, 0.032, 0.018, 0.007)
      box(hand, cloth, -side * 0.03, -0.003, z, 0.067, 0.025, 0.02, 0.009)
      box(hand, rubber, -side * 0.056, 0.013, z, 0.022, 0.042, 0.02, 0.008)
    }
    rod(
      hand,
      cloth,
      [side * 0.013, 0.02, 0.032],
      [-side * 0.008, 0.05, -0.036],
      0.016,
      12,
    )
    batch(hand)
    const sleeve = group(scene)
    // Tapered cloth and a wrist cuff. Vary the folds around the arm so
    // changing grip length scales the sleeve without opening a wrist seam.
    const fabric = new T.CylinderGeometry(0.039, 0.071, 1, 24, 36)
    const points = fabric.attributes.position
    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i),
        y = points.getY(i),
        z = points.getZ(i)
      const fold =
        1 +
        0.046 * Math.sin(y * 72 + x * 38 + z * 25) +
        0.026 * Math.cos(y * 121 - z * 28)
      points.setXYZ(i, x * fold, y, z * fold)
    }
    fabric.computeVertexNormals()
    mesh(sleeve, fabric, cloth)
    tube(sleeve, rubber, 0, 0.414, 0, 0.046, 0.095, 'y', 24)
    for (const y of [0.37, 0.455])
      tube(sleeve, carbon, 0, y, 0, 0.047, 0.012, 'y', 24)
    box(sleeve, rubber, side * 0.033, 0.41, 0.026, 0.032, 0.087, 0.052, 0.009)
    box(sleeve, worn, side * 0.039, 0.41, 0.039, 0.021, 0.052, 0.027, 0.005)
    batch(sleeve)
    const shoulder = new V(side * 0.34, -0.417, 0.035),
      up = new V(0, 1, 0),
      wrist = new V(),
      axis = new V()
    return (x, y, z) => {
      hand.position.set(x, y, z)
      hand.getWorldPosition(wrist)
      wrist.z += 0.032
      wrist.y -= 0.011
      axis.subVectors(wrist, shoulder)
      sleeve.position.lerpVectors(wrist, shoulder, 0.5)
      sleeve.scale.y = axis.length()
      sleeve.quaternion.setFromUnitVectors(up, axis.normalize())
    }
  }
  const left = arm(-1),
    right = arm(1)
  const flash = group(rig, 0, 0.007, -0.54)
  for (let i = 0; i < 8; i++) {
    const ray = mesh(
      flash,
      new T.ConeGeometry(0.015, 0.14, 5),
      paint(i % 2 ? 0xffcf65 : 0xfff3cb),
    )
    ray.rotation.z = (i * Math.PI) / 4
    ray.rotation.x = -0.35
    ray.position.set(
      -sin(ray.rotation.z) * 0.064,
      Math.cos(ray.rotation.z) * 0.064,
      0,
    )
  }
  batch(flash)
  const light = new T.PointLight(0xff952d, 0, 0.9)
  flash.add(light)
  function update(s) {
    const { aim, run, phase, kick, roll, reload, step, swayX, swayY } = s
    const grab = smooth(reload / 0.22) * (1 - smooth((reload - 0.76) / 0.21))
    const lower =
      smooth((reload - 0.24) / 0.21) * (1 - smooth((reload - 0.52) / 0.21))
    const tilt = smooth(reload / 0.21) * (1 - smooth((reload - 0.74) / 0.26))
    const bob = (1 - aim) * step
    const hip = 1 - aim,
      narrow = Math.min(1, camera.aspect / 0.98)
    rig.rotation.order = 'YXZ'
    rig.rotation.set(
      -0.034 * hip + kick - run * 0.39 + tilt * 0.24 + swayY * hip,
      0.159 * hip * narrow + run * 0.53 + tilt * 0.38 + swayX * hip,
      -0.045 * hip + roll - run * 0.36 - tilt * 0.98 + 0.025 * bob * sin(phase),
    )
    rig.position.set(
      (0.173 * hip + 0.012 * bob * sin(phase)) * narrow - 0.045 * tilt,
      -0.122 -
        0.093 * hip -
        0.008 * bob * Math.cos(phase * 2) -
        run * 0.055 +
        tilt * 0.083,
      -0.394 - 0.056 * aim + 0.2 * kick - 0.055 * tilt,
    )
    mag.position.set(
      -0.042 * lower,
      -0.145 - 0.19 * lower,
      -0.064 + 0.02 * lower,
    )
    mag.rotation.x = 0.13 + 0.33 * lower
    left(
      -0.047 + grab * (mag.position.x + 0.009),
      -0.015 + grab * (mag.position.y + 0.015),
      -0.225 + grab * (mag.position.z + 0.225),
    )
    right(0.037, -0.105, 0.087)
    flash.visible = s.flash > 0
    flash.rotation.z = phase * 2 + s.shots * 1.71
    flash.scale.setScalar(0.68 + sin(s.shots) * 0.2)
    light.intensity = flash.visible ? 0.36 : 0
  }
  return { scene, camera, update }
}
