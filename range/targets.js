import * as T from 'three'
import { group, mesh, box, tube, batch, metal, paint } from './model.js'

const graphite = metal(0x252a31, 0.48),
  armor = metal(0xff6d18, 0.32),
  black = metal(0x14171a),
  gray = metal(0x999d9e, 0.65)
const stripe = paint(0xff7426),
  hot = paint(0xffedbd)
function plate(scene, art, x, z, size) {
  const stand = group(scene, x, 0, z)
  box(stand, graphite, 0, 0.075, 0, 0.87, 0.15, 0.57, 0.025)
  box(stand, gray, 0, 0.29, 0, 0.137, 0.47, 0.15)
  for (let s of [-1, 1]) box(stand, black, s * 0.32, 0.16, 0, 0.09, 0.088, 0.38)
  batch(stand)
  const root = group(scene, x, 0.48, z)
  const shape = new T.Shape()
  const outline = [
    [-0.32, 0],
    [0.32, 0],
    [0.39, 0.55],
    [0.39, 1.02],
    [0.2, 1.13],
    [0.16, 1.16],
    [0.16, 1.39],
    [0.1, 1.46],
    [-0.1, 1.46],
    [-0.16, 1.39],
    [-0.16, 1.16],
    [-0.2, 1.13],
    [-0.39, 1.02],
    [-0.39, 0.55],
  ]
  shape.moveTo(...outline[0])
  for (const [a, b] of outline.slice(1)) shape.lineTo(a, b)
  shape.closePath()
  const steel = metal(0x525865, 0.26, 0.68, { map: art.alloy })
  mesh(
    root,
    new T.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelSize: 0.014,
      bevelThickness: 0.009,
      bevelSegments: 1,
    }),
    steel,
  )
  for (const r of [0.245, 0.078])
    mesh(root, new T.RingGeometry(r - 0.026, r, 40), stripe, 0, 0.81, 0.074)
  tube(root, stripe, 0, 0.81, 0.076, 0.045, 0.005, 'z')
  box(root, stripe, 0, 1.294, 0.077, 0.188, 0.046, 0.004)
  for (let side of [-1, 1]) {
    for (const y of [0.18, 0.98])
      tube(root, gray, side * 0.27, y, 0.074, 0.018, 0.009, 'z', 8)
    box(root, stripe, side * 0.225, 0.095, 0.075, 0.092, 0.023, 0.005)
  }
  batch(root)
  root.scale.setScalar(size)
  return { root, x, z, steel, stand, outline }
}
function runner(scene) {
  const root = group(scene, 0, 0, -5.6),
    pelvis = group(root),
    torso = group(pelvis)
  const suit = metal(0x434852, 0.36),
    chest = metal(0xfa711d, 0.34)
  box(pelvis, suit, 0, 0.014, 0, 0.35, 0.22, 0.245, 0.08)
  box(torso, black, 0, 0.211, 0, 0.294, 0.35, 0.204, 0.068)
  box(torso, chest, 0, 0.413, 0, 0.461, 0.33, 0.272, 0.085)
  box(torso, graphite, 0, 0.439, 0.125, 0.32, 0.22, 0.08, 0.035)
  for (let j = 0; j < 3; j++)
    box(torso, hot, 0, 0.4 + j * 0.027, 0.17, 0.16, 0.009, 0.01)
  tube(torso, black, 0, 0.59, 0, 0.084, 0.15)
  const head = group(torso, 0, 0.744, 0)
  box(head, armor, 0, 0, 0, 0.29, 0.31, 0.276, 0.075)
  box(head, black, 0, 0.005, 0.087, 0.288, 0.138, 0.133, 0.038)
  box(head, hot, 0, 0.019, 0.156, 0.205, 0.018, 0.009)
  box(head, graphite, 0, -0.103, 0.069, 0.19, 0.078, 0.145, 0.026)
  const limbs = []
  for (let side of [-1, 1]) {
    const thigh = group(pelvis, side * 0.12, 0, 0),
      shin = group(thigh, 0, -0.44, 0),
      boot = group(shin, 0, -0.43, 0)
    const arm = group(torso, side * 0.308, 0.487, 0),
      fore = group(arm, 0, -0.33, 0)
    for (const [link, length, width] of [
      [thigh, 0.44, 0.165],
      [shin, 0.43, 0.14],
      [arm, 0.33, 0.142],
      [fore, 0.294, 0.12],
    ]) {
      tube(link, graphite, 0, -length / 2, 0, width * 0.42, length)
      tube(link, black, 0, 0, 0, width * 0.46, width * 1.13, 'x')
      tube(link, gray, 0, 0, 0, width * 0.27, width * 1.17, 'x')
      box(
        link,
        armor,
        0,
        -length * 0.45,
        0.024,
        width,
        length * 0.63,
        width,
        0.038,
      )
      box(
        link,
        suit,
        side * width * 0.49,
        -length * 0.45,
        0,
        0.023,
        0.11,
        0.113,
        0.01,
      )
      batch(link)
    }
    box(fore, black, 0, -0.32, 0.022, 0.122, 0.149, 0.163, 0.046)
    box(boot, graphite, 0, -0.03, 0.053, 0.177, 0.154, 0.285, 0.034)
    limbs.push({ side, thigh, shin, boot, arm, fore })
  }
  for (const node of [head, pelvis, torso]) batch(node)
  root.scale.setScalar(1.13)
  function walk(t, stagger) {
    const speed = 2.22 * Math.cos(t * 0.52)
    root.position.x = 4.27 * Math.sin(t * 0.52)
    root.rotation.y = Math.atan(speed * 6)
    // Accumulate travel along the outbound and inbound legs. One step is 0.854 m.
    const travel = speed >= 0 ? root.position.x : 8.54 - root.position.x
    const phase = (travel * Math.PI) / 0.854
    const y = 0.891 + 0.031 * Math.cos(2 * phase)
    pelvis.position.y = y
    torso.rotation.set(
      0.12 - stagger * 0.42,
      Math.sin(phase) * 0.18,
      stagger * 0.12,
    )
    head.rotation.y = -root.rotation.y * 0.45
    for (const { side, thigh, shin, boot, arm, fore } of limbs) {
      // Stance covers half a cycle. Keep the support foot in world space,
      // then solve hip and knee angles for the raised return arc.
      const u = T.MathUtils.euclideanModulo(
        (phase / Math.PI + (side > 0 ? 0 : 1)) * 0.5 + 0.25,
        1,
      )
      const swing = Math.max(0, u * 2 - 1)
      const forward =
        u < 0.5
          ? ((0.5 - u * 2) * 0.854) / root.scale.x
          : ((-0.5 + T.MathUtils.smoothstep(swing, 0, 1)) * 0.854) /
            root.scale.x
      const down = y - 0.107 - 0.21 * Math.sin(swing * Math.PI)
      const knee = 2 * Math.acos(Math.min(1, Math.hypot(forward, down) / 0.87))
      thigh.rotation.x = -Math.atan2(forward, down) - knee * 0.5
      shin.rotation.x = knee
      boot.rotation.x = -shin.rotation.x - thigh.rotation.x
      arm.rotation.x = forward * 1.15 + 0.22
      arm.rotation.z = side * 0.16
      fore.rotation.x = -1.36 + forward * 0.24
    }
  }
  return { root, walk, steel: chest, limbs, head, pelvis, torso }
}
// Draw the moving silhouettes on the flat lane. The environment keeps its
// cached depth map. One translucent layer prevents overlapping limbs from
// double-darkening the ground, and stays out of the hit query.
function movingShadows(scene, items, direction) {
  const bot = items.find((item) => item.walk)
  const shade = {
    color: 0x171723,
    opacity: 0.41,
    transparent: true,
    depthWrite: false,
  }
  const plateMat = new T.MeshBasicMaterial({ ...shade, side: T.DoubleSide })
  plateMat.forceSinglePass = true
  const projection = new T.Matrix4().set(
    1,
    direction.x,
    0,
    0,
    0,
    0,
    0,
    0.021,
    0,
    direction.z,
    1,
    0,
    0,
    0,
    0,
    1,
  )
  const plates = items
    .filter((item) => item.outline)
    .map((item) => {
      const shape = new T.Shape(
        item.outline.map(([x, y]) => new T.Vector2(x, y)),
      )
      const shadow = new T.Mesh(new T.ShapeGeometry(shape), plateMat)
      shadow.matrixAutoUpdate = false
      scene.add(shadow)
      return { root: item.root, shadow }
    })
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 192
  const ctx = canvas.getContext('2d')
  const texture = new T.CanvasTexture(canvas)
  const mat = new T.MeshBasicMaterial({ ...shade, map: texture })
  const ground = new T.Mesh(new T.PlaneGeometry(6, 6), mat)
  ground.rotation.x = -Math.PI / 2
  scene.add(ground)
  const v = new T.Vector3()
  function project(node, y = 0) {
    v.set(0, y, 0).applyMatrix4(node.matrixWorld)
    v.addScaledVector(direction, v.y).sub(ground.position)
    ctx.lineTo(v.x, v.z)
  }
  function segment(a, b, width, end = 0) {
    ctx.beginPath()
    project(a)
    project(b, end)
    ctx.lineWidth = width
    ctx.stroke()
  }
  ctx.scale(32, 32)
  ctx.translate(3, 3)
  ctx.strokeStyle = 'white'
  ctx.lineCap = 'round'
  return () => {
    for (const { root, shadow } of plates) {
      root.updateMatrix()
      shadow.matrix.multiplyMatrices(projection, root.matrix)
      shadow.matrixWorldNeedsUpdate = true
    }
    bot.root.updateMatrixWorld(true)
    ground.position.copy(bot.root.position).add(direction)
    ground.position.y = 0.021
    ctx.clearRect(-3, -3, 6, 6)
    segment(bot.head, bot.pelvis, 0.35)
    for (const { arm, fore, thigh, shin, boot } of bot.limbs) {
      segment(arm, fore, 0.15)
      segment(fore, fore, 0.14, -0.34)
      segment(thigh, shin, 0.19)
      segment(shin, boot, 0.16)
    }
    texture.needsUpdate = true
  }
}
export function targets(scene, yard, art) {
  const items = [
    [-3.1, -1, 1.08],
    [0, -10, 1.25],
    [3.9, -4, 1.15],
    [-5.3, -12, 1.15],
    [5, -20, 1.33],
    [-2.3, -23, 1.5],
    [1.5, -32, 1.75],
    [-5, -32, 1.6],
  ].map((args) => plate(scene, art, ...args))
  const bot = runner(scene)
  items.push(bot)
  for (const item of items) {
    item.root.traverse((m) => {
      if (m.isMesh) {
        m.userData.target = item
        m.castShadow = false
      }
    })
    item.cool = 0
    if (item.stand) yard.shadow(item.x, item.z, 1.65, 1.15)
  }
  const blob = yard.shadow(0, -5.6, 1.75, 1)
  function update(t, dt) {
    for (const item of items) {
      item.cool = Math.max(0, item.cool - dt)
      const recoil = item.cool / 0.92
      item.steel.emissive.setRGB(recoil ** 5, 0.16 * recoil ** 5, 0.012)
      if (item.walk) {
        item.walk(t, recoil)
        blob.position.x = item.root.position.x
      } else
        item.root.rotation.x =
          -1.48 * Math.min(1, Math.sin(Math.PI * recoil) * 2.7)
    }
  }
  return { items, update, shadows: movingShadows(scene, items, yard.sunlight) }
}
