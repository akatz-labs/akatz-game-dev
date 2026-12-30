import * as T from 'three'
import { loadDetail, offsetTile, surface } from './surfaces.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import {
  V,
  group,
  mesh,
  box,
  rod,
  tube,
  batch,
  metal,
  paint,
  label,
  decal,
  radial,
} from './model.js'

// Blend the two sides of the panorama where the environment wraps. The
// reflected samples converge to the same color at the longitudinal seam.
function wrapPanorama(image) {
  const canvas = document.createElement('canvas')
  const { width, height } = image
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.drawImage(image, 0, 0)
  ctx.translate(width, 0)
  ctx.scale(-1, 1)
  const feather = ctx.createLinearGradient(0, 0, width, 0)
  for (const t of [0, 0.035, 0.965, 1]) {
    feather.addColorStop(
      t,
      t === 0 || t === 1 ? 'rgba(255,255,255,.5)' : 'transparent',
    )
  }
  const mask = document.createElement('canvas')
  mask.width = width
  mask.height = height
  const layer = mask.getContext('2d')
  layer.fillStyle = feather
  layer.fillRect(0, 0, width, height)
  layer.globalCompositeOperation = 'source-in'
  layer.drawImage(image, 0, 0)
  ctx.drawImage(mask, 0, 0)
  return canvas
}

export async function loadArt() {
  const textures = new T.TextureLoader(),
    models = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
  const art = {}
  await Promise.all([
    ...[
      'sky.webp',
      'grit.jpg',
      'grit-n.jpg',
      'steel.jpg',
      'steel-n.jpg',
      'cement.jpg',
      'cement-n.jpg',
      'alloy.jpg',
    ].map(async (file) => {
      const map = await textures.loadAsync('assets/' + file)
      map.wrapS = map.wrapT = T.RepeatWrapping
      if (!file.includes('-n')) map.colorSpace = T.SRGBColorSpace
      if (file === 'sky.webp') {
        map.image = wrapPanorama(map.image)
        map.wrapT = T.ClampToEdgeWrapping
      } else {
        map.anisotropy = 4
      }
      art[file.split('.')[0]] = map
    }),
    ...['gravel', 'stone'].map(async (name) => {
      art[name] = await loadDetail(textures, name)
    }),
    ...['case', 'barrier', 'drum'].map(async (key) => {
      const { scene } = await models.loadAsync('assets/' + key + '.glb')
      scene.traverse((m) => {
        if (m.isMesh) m.receiveShadow = m.castShadow = true
      })
      art[key] = scene
    }),
  ])
  return art
}
export function makeYard(scene, art) {
  const sun = new T.DirectionalLight(0xffdfb5, 4.2)
  sun.position.set(14, 15, -32)
  sun.target.position.set(0, 0, -10)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, {
    left: -24,
    right: 24,
    bottom: -24,
    top: 24,
    near: 0.5,
    far: 80,
  })
  sun.shadow.normalBias = 0.017
  sun.shadow.bias = -0.00018
  scene.add(sun, sun.target, new T.HemisphereLight(0xa6cbff, 0xeab989, 1.05))
  scene.fog = new T.FogExp2(0xc6ceda, 0.015)
  art.sky.mapping = T.EquirectangularReflectionMapping
  scene.background = art.sky
  scene.backgroundRotation.y = -1.58
  scene.environment = art.sky
  scene.environmentIntensity = 0.42
  const solid = group(scene),
    detailing = group(scene),
    blockers = [],
    colliders = []
  function solidBox(x, y, z, w, h, d) {
    const bb = new T.Box3().setFromCenterAndSize(new V(x, y, z), new V(w, h, d))
    blockers.push(bb)
    colliders.push(bb)
  }
  const stone = { detail: art.stone, period: 1.37, strength: 0.53 }
  const gravel = { detail: art.gravel, period: 0.91, strength: 0.61 }
  const cement = surface(art, 'cement', 0xd5cabb, 3.1, stone),
    steel = surface(art, 'steel', 0xb48190, 3.6)
  const lane = (stripe) =>
    surface(art, 'grit', 0xdbc8ae, 5.5, { ...gravel, stripe })
  const dust = lane(),
    ochre = lane(0xe49b28),
    chalk = lane(0xeee3c5)
  const ground = box(solid, dust, 0, -0.16, -14, 125, 0.32, 112)
  const { width, depth } = ground.geometry.parameters
  function stripe(mat, x, y, z, w, h, d) {
    // Top face UVs run along +X and -Z from the ground's lower left corner.
    const mark = box(solid, mat, x, y, z, w, h, d)
    offsetTile(
      mark,
      x - ground.position.x + (width - w) / 2,
      ground.position.z - z + (depth - d) / 2,
    )
  }
  const rail = metal(0x3e4446, 0.6),
    coal = metal(0x24282a),
    yellow = metal(0xe49b28),
    lamp = paint(0xffedb6)
  const halo = radial()
  const shade = new T.MeshBasicMaterial({
    map: halo,
    color: 0x120d09,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
  })
  function shadow(x, z, w, d) {
    const m = decal(detailing, shade, x, 0.009, z, w, d)
    m.userData.dynamic = true
    m.rotation.x = -Math.PI / 2
    return m
  }
  // A repeatable layout keeps comparisons stable after a reload.
  let seed = 428
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  function prop(id, x, z, angle = 0, scale = 1, y = 0) {
    const obj = art[id].clone()
    obj.rotation.y = angle
    obj.position.set(x, y, z)
    obj.scale.setScalar(scale)
    const bb = new T.Box3().setFromObject(obj),
      size = bb.getSize(new V()),
      center = bb.getCenter(new V())
    obj.position.add(new V(x - center.x, y - bb.min.y, z - center.z))
    scene.add(obj)
    solidBox(x, y + size.y / 2, z, ...size)
    shadow(x, z, size.x * 1.55, size.z * 1.5)
    return size.y
  }
  for (const side of [-1, 1]) {
    const x = side * 9
    for (let i = 0; i < 9; i++) {
      const z = 6 - i * 5,
        h = i < 2 ? 4.25 : 3.15
      const panel = box(
        solid,
        i % 3 === 2 ? steel : cement,
        x,
        h / 2,
        z,
        0.45,
        h,
        4.99,
      )
      if (panel.material === cement) offsetTile(panel, z * side, 0.61 * i)
      box(solid, rail, x, h, z, 0.56, 0.13, 5)
      box(solid, rail, x, 0.14, z, 0.62, 0.28, 5)
      box(solid, rail, x - side * 0.24, h / 2, z + 2.46, 0.16, h + 0.4, 0.18)
      if (i >= 2) {
        for (let k = 0; k < 3; k++)
          box(solid, coal, x, h + 0.18 * k + 0.16, z, 0.018, 0.022, 5)
        box(solid, rail, x, h + 0.34, z + 2.46, 0.06, 0.7, 0.06)
      }
      if (i % 2 === 1) {
        box(solid, coal, x - side * 0.34, h - 0.38, z, 0.3, 0.26, 1)
        box(solid, lamp, x - side * 0.51, h - 0.38, z, 0.04, 0.15, 0.82)
      }
      if (i % 3 !== 2) {
        for (let k = 0; k < 5; k++)
          box(solid, rail, x - side * 0.235, 0.78 * k + 0.3, z, 0.025, 0.018, 5)
      }
    }
    for (let i = 0; i < 11; i++) {
      const z = 5 - 3.65 * i
      stripe(ochre, side * 5.3, 0.008, z, 0.09, 0.009, 2.65)
      if (i % 2 === 0) stripe(chalk, side * 5, 0.009, z, 0.32, 0.01, 0.085)
    }
    for (let i = 0; i < 3; i++)
      box(
        solid,
        yellow,
        x - side * 0.26,
        1.88,
        side < 0 ? -0.59 - i * 0.46 : 0.3 - i * 0.46,
        0.04,
        3,
        0.23,
      ).rotation.x = -0.37 * side
    decal(
      detailing,
      label('04'),
      x - side * 0.28,
      1.99,
      1.92,
      5.6,
      2.9,
      (-side * Math.PI) / 2,
    )
    prop('barrier', side * 5.65, -4, side * 0.23, 1.45)
    prop('barrier', side * 3.4, -15, -side * 0.11, 1.1)
    prop('barrier', side * 6.4, -24, side * 0.13, 1.5)
    prop('drum', side * 6.7, -6)
    prop('drum', side * 6.85, -7)
    prop('drum', side * 4, -15.95)
    const ch = prop('case', side * 6.99, 0.4, 0.08, 1.12)
    prop('case', side * 6.99, 0.4, -0.04, 1.12, ch)
    prop('case', side * 6.99, 0.4, 0.12, 1.12, ch * 2)
    box(solid, cement, side * 2.4, 0.235, -7, 2.2, 0.47, 0.54)
    solidBox(side * 2.4, 0.235, -7, 2.2, 0.47, 0.54)
    for (let i = 0; i < 4; i++)
      box(
        solid,
        yellow,
        side * 2.4 - 0.4 + i * 0.23,
        0.235,
        -6.72,
        0.12,
        0.46,
        0.02,
      ).rotation.z = -0.35
  }
  for (const z of [-37, 10]) {
    // Hide UV transitions behind the upright rails along the end walls.
    for (let i = -5; i < 5; i++) {
      const left = Math.max(-9.5, 2 * i),
        right = Math.min(9.5, 2 * i + 2)
      const panel = box(
        solid,
        cement,
        (left + right) / 2,
        2,
        z,
        right - left,
        4,
        0.5,
      )
      offsetTile(panel, i * 1.77, i * 0.81 + z)
    }
    box(solid, coal, 0, 4, z, 19, 0.16, 0.6)
    for (let i = -4; i <= 4; i++) box(solid, rail, i * 2, 2, z, 0.13, 4.2, 0.68)
  }
  for (let x of [-6, 0, 6])
    decal(detailing, label('40 M'), x, 2.95, -36.62, 3.6, 1.08)
  decal(detailing, label('RANGE   04'), 0, 2, 9.64, 7, 1.6, Math.PI)
  for (let z of [3, -5, -15, -25]) {
    stripe(chalk, 0, 0.01, z, 10.7, 0.015, 0.07)
    for (let side of [-1, 1])
      stripe(ochre, side * 5.1, 0.014, z, 0.45, 0.015, 0.19)
  }
  // Elevated gantry, range control tower, work lights and overhead power.
  box(solid, rail, 0, 5.48, -16, 22, 0.45, 1.8)
  for (let y of [5.55, 6.2, 6.65])
    box(solid, y === 6.65 ? yellow : coal, 0, y, -15.12, 22, 0.064, 0.065)
  for (let i = -10; i <= 10; i++)
    box(solid, rail, i, 6.1, -15.13, 0.055, 1.2, 0.055)
  box(solid, coal, 0, 5.93, -15.05, 3.3, 1.65, 0.06)
  for (let x of [-0.55, 0, 0.55])
    box(solid, yellow, x, 5.93, -15, 0.31, 1.05, 0.03).rotation.z = -0.5
  for (let side of [-1, 1]) {
    const x = side * 7.7
    box(solid, cement, x, 2.6, -16, 0.6, 5.2, 0.7)
    solidBox(x, 2.6, -16, 0.6, 5.2, 0.7)
    rod(solid, rail, [x, 3, -16], [side * 5.2, 5.42, -16], 0.13)
    for (let i = 0; i < 2; i++) {
      const path = new T.CatmullRomCurve3([
        new V(x, 5.4, -16),
        new V(x * 0.6, 4.7 + i * 0.25, -15.8),
        new V(side * 0.9, 5.4, -16),
      ])
      mesh(solid, new T.TubeGeometry(path, 16, 0.034, 5), coal)
    }
    for (const z of [-4, -26]) {
      tube(solid, rail, side * 9.4, 4, z, 0.11, 8)
      for (let i = -1; i < 2; i++) {
        box(solid, rail, side * 9.4 + i * 0.63, 7.9, z, 0.59, 0.45, 0.21)
        box(
          solid,
          lamp,
          side * 9.4 + i * 0.63,
          7.88,
          z + 0.12,
          0.48,
          0.34,
          0.03,
        )
      }
    }
  }
  const tower = group(scene, 9.9, 0, -22)
  box(tower, cement, 0, 3.9, 0, 3.8, 7.8, 4.2)
  box(tower, rail, 0, 7.36, 0, 6, 0.4, 6)
  box(tower, metal(0x29465a, 0.58, 0.19), 0, 8.43, 0, 4.4, 1.7, 4.3)
  for (let i = -2; i <= 2; i++) {
    box(tower, rail, i, 8.5, 2.2, 0.12, 2, 0.16)
    box(tower, rail, -2.22, 8.5, i, 0.16, 2, 0.12)
    box(tower, yellow, i * 1.38, 8, 2.89, 0.07, 1, 0.07)
  }
  box(tower, coal, 0, 9.4, 0, 5.3, 0.3, 5.5)
  box(tower, yellow, 0, 8.5, 2.9, 5.6, 0.07, 0.07)
  tube(tower, rail, -1, 10, 0, 0.052, 5)
  rod(tower, coal, [-1, 10, 0], [1.9, 9.46, 0], 0.037)
  decal(detailing, label('R04'), 9.9, 6.35, -19.87, 3.4, 1.38)
  batch(tower)
  const cliffs = [0x6f6e70, 0x7a736f, 0x5d5b5d].map((color) =>
    surface(art, 'cement', color, 5.7, { ...stone, strength: 0.95 }),
  )
  const rocks = [metal(0x92674b), metal(0xab7957), metal(0x775b46)]
  for (let i = 0; i < 85; i++) {
    const x = (rand() < 0.5 ? -1 : 1) * (18 + rand() * 40)
    const m = mesh(
      solid,
      new T.DodecahedronGeometry(1, 3),
      cliffs[i % 3],
      x,
      0,
      22 - rand() * 90,
    )
    const uv = m.geometry.attributes.uv
    for (let j = 0; j < uv.count; j++)
      uv.setXY(j, uv.getX(j) * 5 + i * 0.32, uv.getY(j) * 2)
    const points = m.geometry.attributes.position
    for (let j = 0; j < points.count; j++) {
      const a = points.getX(j),
        b = points.getZ(j)
      points.setY(
        j,
        points.getY(j) +
          0.09 * Math.sin(a * 16 + i) * Math.cos(b * 9) +
          0.035 * Math.cos(b * 23),
      )
    }
    m.geometry.computeVertexNormals()
    m.scale.set(6 + rand() * 6, 4 + rand() * 7, 6 + rand() * 6)
    m.rotation.y = i
  }
  for (let i = 0; i < 520; i++) {
    const x = (rand() < 0.5 ? -1 : 1) * (rand() * 8.7),
      z = 8 - rand() * 43,
      r = 0.015 + rand() ** 4 * 0.09
    const pebble = mesh(
      solid,
      new T.IcosahedronGeometry(r),
      rocks[i % 3],
      x,
      0,
      z,
    )
    pebble.scale.y = 0.63
  }
  for (let i = 0; i < 130; i++) {
    const x = (i % 2 ? -1 : 1) * (7.3 + rand() * 1.36),
      z = 7 - rand() * 42
    for (let j = 0; j < 7; j++)
      rod(
        solid,
        rocks[1],
        [x, 0, z],
        [x + (rand() - 0.5) * 0.5, rand() * 0.4, z + rand() * 0.2],
        0.012,
        3,
      )
  }
  for (let i = 0; i < 6; i++)
    shadow(i % 2 ? 8.45 : -8.45, 1 - Math.floor(i / 2) * 15, 2.2, 25)
  batch(solid)
  batch(detailing)
  const sunlight = sun.target.position.clone().sub(sun.position)
  sunlight.divideScalar(-sunlight.y)
  return { blockers, colliders, solid, tower, shadow, sunlight }
}
