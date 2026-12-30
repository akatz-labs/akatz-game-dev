import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import {
  group,
  box,
  tube,
  batch,
  metal,
  paint,
  decal,
  label,
  radial,
} from './model.js'

// The optic mounts on the animated receiver. Its clear aperture lies on this axis.
const sightHeight = 0.102
function optic(weapon, art) {
  const mount = group(weapon, 0, sightHeight, -0.062)
  const shell = metal(0x393f48, 0.63, 0.34, { map: art.alloy })
  const lip = metal(0x171e24, 0.38, 0.68),
    brass = metal(0xad8552, 0.75, 0.37)
  const steel = metal(0x91959a, 0.76, 0.31),
    black = metal(0x091017)
  const orange = paint(0xffa94e)
  function block(mat, x, y, z, w, h, d, r = 0.002) {
    return box(mount, mat, x, y, z, w, h, d, r)
  }
  block(lip, 0, -0.054, 0, 0.072, 0.016, 0.108)
  block(shell, 0, -0.043, 0, 0.083, 0.014, 0.105)
  block(black, 0, -0.036, 0, 0.062, 0.004, 0.084)
  block(shell, 0, 0.036, 0, 0.059, 0.008, 0.034)
  block(lip, 0, 0.035, 0.016, 0.057, 0.005, 0.009)
  for (const side of [-1, 1]) {
    block(shell, side * 0.037, -0.006, 0, 0.009, 0.066, 0.034, 0.003)
    block(lip, side * 0.037, -0.005, 0.015, 0.008, 0.063, 0.009)
    block(shell, side * 0.032, 0.03, 0, 0.01, 0.021, 0.034).rotation.z =
      side * 0.78
    block(lip, side * 0.032, 0.03, 0.016, 0.008, 0.019, 0.008).rotation.z =
      side * 0.78
    tube(mount, shell, side * 0.044, -0.026, 0, 0.014, 0.022, 'x', 24)
    tube(mount, brass, side * 0.055, -0.026, 0, 0.011, 0.003, 'x', 24)
    tube(mount, lip, side * 0.057, -0.026, 0, 0.008, 0.002, 'x', 12)
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI) / 9
      block(
        lip,
        side * 0.051,
        -0.026 + 0.014 * Math.sin(a),
        0.014 * Math.cos(a),
        0.007,
        0.0015,
        0.0015,
        0.0004,
      ).rotation.x = -a
    }
    tube(mount, steel, side * 0.033, -0.044, 0.053, 0.0038, 0.003, 'z', 12)
    tube(mount, black, side * 0.033, -0.044, 0.055, 0.0019, 0.001, 'z', 6)
  }
  for (let i = -4; i <= 4; i++)
    block(
      i === 0 ? brass : shell,
      i * 0.006,
      -0.034,
      0.032,
      0.003,
      0.002,
      0.019,
      0.0004,
    )
  for (let i = -1; i <= 1; i++)
    block(
      orange,
      i * 0.006,
      -0.043,
      0.053,
      0.0028,
      0.006,
      0.001,
      0,
    ).rotation.z = -0.46
  block(
    metal(0x53c8d9, 0.17, 0.09, {
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    }),
    0,
    0,
    0,
    0.065,
    0.064,
    0.0008,
    0,
  )
  batch(mount)
  decal(mount, label('RANGE  /  04'), 0, -0.054, 0.055, 0.045, 0.007)
}

function detail(mesh, source, metallic) {
  const detail = source.clone()
  detail.channel = 1
  detail.needsUpdate = true
  const material = mesh.material
  material.metalness = metallic ? 0.56 : 0.035
  material.roughness = metallic ? 0.47 : 0.89
  material.bumpMap = detail
  material.bumpScale = metallic ? 0.00028 : 0.00044
  material.customProgramCacheKey = () => (metallic ? 'alloy' : 'cloth')
  const surface = metallic
    ? `
    float pits=texture2D(bumpMap,vBumpMapUv*.34).r;
    diffuseColor.rgb *= vec3(.90,.95,1.)*clamp(.63 + grain*1.5 + .24*pits,.69,1.4);
    diffuseColor.rgb += max(0.,grain-.47)*.105;
 `
    : `
    // A two-scale field pattern, with a fine weave on the near sleeve.
    vec2 cell=floor(vBumpMapUv*75.)/75.;
    float dye=texture2D(bumpMap,cell*.25).r + .45*texture2D(bumpMap,cell*.54).r;
    float weave=sin(vBumpMapUv.x*595.)*sin(vBumpMapUv.y*602.);
    float lum=dot(diffuseColor.rgb,vec3(.299,.587,.114));
    vec3 fabric=mix(diffuseColor.rgb,vec3(lum),.68);
    float shade=.66+.26*step(.24,dye)+.25*step(.39,dye);
    diffuseColor.rgb=fabric*vec3(.84,.77,.68)*shade*(.76+grain+.078*weave);
 `
  // Sample grain in the baked rest-pose UV set so it follows every joint.
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
     #include <map_fragment>
     float grain = texture2D(bumpMap,vBumpMapUv).r;
     ${surface}
   `,
    )
  }
}
export async function loadRifle() {
  return new GLTFLoader().loadAsync('assets/kestrel.glb')
}
export function rifle(art, model) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(57, 1, 0.008, 4)
  scene.environment = art.sky
  scene.environmentIntensity = 0.68
  scene.add(new T.HemisphereLight(0xe1efff, 0xffd7af, 1.34))
  const key = new T.DirectionalLight(0xffddb0, 3.7)
  key.position.set(2, 4, -2)
  scene.add(key)
  const fill = new T.DirectionalLight(0xaaccff, 1.28)
  fill.position.set(-4, 2, 2)
  scene.add(fill)
  const rig = model.scene
  scene.add(rig)
  const node = (name) => rig.getObjectByName(name)
  const weapon = node('Weapon')
  rig.traverse((mesh) => {
    if (!mesh.isSkinnedMesh) return
    mesh.frustumCulled = false
    if (mesh.geometry.attributes.uv1)
      detail(
        mesh,
        mesh.name.startsWith('Field') ? art.grit : art.alloy,
        !mesh.name.includes('Cloth'),
      )
  })
  node('Iron_sights').scale.setScalar(0.001)
  optic(weapon, art)
  const light = new T.PointLight(0xffae56, 0, 1.2)
  node('Muzzle').add(light)
  const halo = new T.Sprite(
    new T.SpriteMaterial({
      map: radial(),
      color: 0xffb151,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  halo.scale.setScalar(0.48)
  node('Muzzle').add(halo)
  const mixer = new T.AnimationMixer(rig)
  function action(name) {
    const clip = T.AnimationClip.findByName(model.animations, name)
    const track = mixer.clipAction(clip).play()
    track.paused = true
    return track
  }
  const fire = action('Shoot'),
    reload = action('Reload')
  const base = weapon.position.clone(),
    baseRotation = weapon.quaternion.clone()
  const pivot = new T.Vector3(),
    facing = new T.Quaternion(),
    rotation = new T.Euler(0, 0, 0, 'YXZ')
  function update(s) {
    // Seek directly on the simulation clock, including the 33ms trigger lead-in.
    // Repeated shots restart from the same pose without stacking actions.
    const loading = s.reload > 0
    const age = s.time - s.lastShot
    const shooting = age < fire.getClip().duration - 0.033
    // An empty magazine starts a reload on the same tick as the last shot.
    // Let its flash and bolt travel finish as the support hand starts to move.
    const reloadWeight = loading ? T.MathUtils.smoothstep(age, 0.035, 0.115) : 0
    reload.time = s.reload * reload.getClip().duration
    fire.time = shooting ? 0.033 + age : 0
    reload.setEffectiveWeight(reloadWeight)
    fire.setEffectiveWeight(1 - reloadWeight)
    mixer.update(0)
    const { step, phase, run, swayX, swayY } = s
    const aim = T.MathUtils.smoothstep(s.aim, 0, 1)
    const hip = 1 - aim,
      narrow = Math.min(1, camera.aspect / 0.94)
    const bob = step * hip * (1 - run * 0.6)
    const offset = loading ? Math.sin(Math.PI * s.reload) : 0
    const breath = Math.sin(2.55 * s.time) * 0.0025 * hip
    const raise = 1 - offset
    const motion =
      shooting && !loading ? Math.min(1, s.motion * (1 - 0.7 * aim)) : 1
    pivot.lerpVectors(weapon.position, base, motion)
    facing.slerpQuaternions(weapon.quaternion, baseRotation, motion).invert()
    rotation.set(
      -0.03 * hip * raise -
        run * 0.29 +
        swayY * hip +
        s.kick * (0.24 - 0.17 * aim),
      0.209 * hip * raise * narrow + run * 0.47 + swayX * hip,
      -0.057 * hip * raise +
        s.roll * 0.46 -
        run * 0.38 +
        0.021 * bob * Math.sin(phase),
    )
    rig.quaternion.setFromEuler(rotation).multiply(facing)
    rig.position.copy(pivot).applyQuaternion(rig.quaternion).negate()
    rig.position.x +=
      (0.187 * hip * raise + 0.011 * bob * Math.sin(phase)) * narrow -
      0.019 * offset
    rig.position.y +=
      -sightHeight -
      0.075 * hip * raise -
      0.054 * offset -
      0.006 * bob * Math.cos(phase * 2) -
      run * 0.026 +
      breath
    rig.position.z += -0.311 - 0.098 * aim - 0.076 * offset + 0.11 * s.kick
    const flash = shooting ? Math.max(0, 1 - age / 0.047) : 0
    halo.material.opacity = flash * (0.8 - 0.44 * aim)
    light.intensity = flash * 0.59
  }
  return { scene, camera, update }
}
