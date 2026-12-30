import * as T from 'three'
import { loadArt, makeYard } from './yard.js'
import { rifle, loadRifle } from './rifle.js'
import { targets } from './targets.js'
import { sound } from './sound.js'
import wav from './assets/effects.wav'
import {
  presets,
  sliders,
  fresh,
  follow,
  tick,
  stepTime,
  startReload,
} from './simulation.js'

const el = (id) => document.getElementById(id)
const canvas = el('view'),
  hint = el('hint'),
  panel = el('panel')
const coarse = matchMedia('(pointer:coarse)').matches
const clamp = T.MathUtils.clamp,
  rad = T.MathUtils.degToRad
const saveKey = 'range04.settings.v1'
let profile = 'Classic',
  best = {},
  options = {}
try {
  const prefs = JSON.parse(localStorage.getItem(saveKey))
  if (prefs && Object.hasOwn(presets, prefs.profile)) {
    profile = prefs.profile
    for (const [name, time] of Object.entries(prefs.best || {}))
      if (Number.isFinite(time)) best[name] = time
    for (const [, ...rows] of sliders)
      for (const [key, , min, max] of rows) {
        const value = prefs.settings?.[key]
        if (Number.isFinite(value)) options[key] = clamp(value, min, max)
      }
  }
} catch {
  el('saved').textContent =
    'Storage unavailable. Changes apply to this session.'
}
const settings = { ...presets[profile], ...options }
const audio = sound(settings, wav, (message) => {
  el('audioStatus').textContent = message
  el('testSound').textContent = settings.volume ? 'Test sound' : 'Enable sound'
})
// Touch release and click are activation events on browsers that reject
// pointerdown. Also recover after a tab switch or phone interruption.
for (const event of [
  'pointerdown',
  'pointerup',
  'touchend',
  'click',
  'keydown',
]) {
  document.addEventListener(event, audio.enable, {
    capture: true,
    passive: true,
  })
}
el('testSound').onclick = () => {
  if (!settings.volume) {
    settings.volume = presets[profile].volume
    reflect()
    save()
  }
  audio.test()
}
const s = fresh()
let trial = false,
  start = null,
  finish = null,
  recordable = true
const changed = () =>
  Object.keys(settings).some((k) => settings[k] !== presets[profile][k])
function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({ profile, settings, best }))
  } catch {
    el('saved').textContent = 'Settings are active for this session only.'
  }
}
function reflect() {
  audio.volume()
  for (const b of el('presets').children) {
    b.classList.toggle('active', profile === b.textContent)
    b.classList.toggle('custom', profile === b.textContent && changed())
  }
  for (const input of panel.querySelectorAll('input')) {
    input.value = settings[input.name]
    input.previousElementSibling.value =
      settings[input.name] + input.dataset.unit
  }
}
function preset(name) {
  profile = name
  Object.assign(settings, presets[name])
  reflect()
  save()
  if (start !== null) recordable = false
}
for (const name of Object.keys(presets)) {
  const b = document.createElement('button')
  b.textContent = name
  b.onclick = () => preset(name)
  el('presets').append(b)
}
for (const [category, ...rows] of sliders) {
  const heading = document.createElement('h3')
  heading.textContent = category
  el('sliders').append(heading)
  for (const [key, title, min, max, step, unit] of rows) {
    const label = document.createElement('label'),
      input = document.createElement('input')
    Object.assign(input, { type: 'range', min, max, step, name: key })
    input.dataset.unit = unit
    input.oninput = () => {
      settings[key] = input.valueAsNumber
      reflect()
      if (start !== null) recordable = false
    }
    input.onchange = save
    label.append(title, document.createElement('output'), input)
    el('sliders').append(label)
  }
}
el('defaults').onclick = () => preset(profile)
reflect()

async function play() {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  })
  renderer.autoClear = false
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(67, 1, 0.045, 200)
  camera.rotation.order = 'YXZ'
  const [art, model] = await Promise.all([loadArt(), loadRifle()])
  const yard = makeYard(scene, art),
    gun = rifle(art, model),
    range = targets(scene, yard, art)
  const ray = new T.Raycaster(),
    v = new T.Vector3(),
    vel = new T.Vector3()
  const solids = [
    yard.solid,
    yard.tower,
    ...range.items.map((t) => t.stand).filter(Boolean),
  ]
  const course = [...yard.colliders]
  for (const plate of range.items.filter((t) => t.stand)) {
    course.push(
      new T.Box3().setFromCenterAndSize(
        new T.Vector3(plate.x, 1, plate.z),
        new T.Vector3(0.86, 2, 0.34),
      ),
    )
  }
  // Static shadows for architecture. A small grounding shadow follows the runner.
  renderer.shadowMap.needsUpdate = true
  let yaw = 0,
    pitch = -0.01,
    foot = 0,
    height = 1.64,
    air = 0,
    grounded = true
  let mx = 0,
    my = 0,
    sway = 0,
    lift = 0,
    marker = 0,
    message = 0
  const keys = new Set(),
    touches = new Map()
  const input = { fire: false, aim: false, sprint: false }
  let retryClick = false,
    pendingClick = false
  let left = false,
    right = false,
    tap = false,
    toggleAim = false,
    crouch = false,
    drag = false,
    noLock = !canvas.requestPointerLock
  let stickX = 0,
    stickY = 0,
    lockX = 0,
    lockY = 0
  const shots = [],
    trailMat = new T.MeshBasicMaterial({ color: 0xffcd72 })
  const sparkGeo = new T.BoxGeometry(0.016, 0.016, 0.077),
    holeGeo = new T.CircleGeometry(0.045, 10)
  const holeMat = new T.MeshBasicMaterial({
    color: 0x221c19,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  })
  const cursor = new T.Vector2(),
    aimPoint = new T.Vector3(),
    origin = new T.Vector3()
  const hitscan = () => {
    const list = ray.intersectObjects(
      [
        ...solids,
        ...range.items.filter((t) => t.cool === 0).map((t) => t.root),
      ],
      true,
    )
    let hit = list[0]
    for (const bb of yard.blockers) {
      if (!ray.ray.intersectBox(bb, v)) continue
      const distance = v.distanceTo(ray.ray.origin)
      if (!hit || distance < hit.distance) hit = { point: v.clone(), distance }
    }
    return hit
  }
  function trace(spread) {
    if (trial && start === null) {
      start = s.time
      recordable = !changed()
    }
    audio.shot()
    const a = Math.random() * Math.PI * 2
    const radius =
      (Math.tan(rad(spread)) * Math.sqrt(Math.random())) /
      Math.tan(rad(camera.fov / 2))
    cursor.set((Math.cos(a) * radius) / camera.aspect, Math.sin(a) * radius)
    ray.setFromCamera(cursor, camera)
    let hit = hitscan()
    // Reject a near obstruction between a low muzzle and the sight's intended point.
    origin
      .set(0.16 * (1 - s.aim), -0.16 * (1 - s.aim), -0.29)
      .applyMatrix4(camera.matrixWorld)
    aimPoint.subVectors(hit?.point ?? ray.ray.at(camera.far, v), origin)
    const distance = aimPoint.length()
    ray.set(origin, aimPoint.normalize())
    const obstacle = hitscan()
    if (obstacle && obstacle.distance < distance - 0.025) hit = obstacle
    if (!hit) return
    const item = hit.object?.userData.target
    const p = hit.point
    if (item) {
      item.cool = 0.92
      s.hits++
      marker = 0.154
      audio.hit(hit.distance)
      el('toast').textContent =
        (item.walk ? 'RUNNER' : 'STEEL') +
        '   ' +
        Math.round(hit.distance) +
        ' m'
      message = 0.54
      if (trial && s.hits === 10) {
        finish = s.time - start
        if (recordable) {
          best[profile] = Math.min(best[profile] ?? Infinity, finish)
          save()
        }
        left = tap = false
      }
    } else if (hit.face) {
      const m = new T.Mesh(holeGeo, holeMat)
      m.position.copy(p)
      const normal = hit.face.normal
        .clone()
        .transformDirection(hit.object.matrixWorld)
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), normal)
      scene.add(m)
      shots.push({ m, life: 12 })
    }
    for (let i = 0; i < (item ? 13 : 4); i++) {
      const m = new T.Mesh(sparkGeo, trailMat)
      const speed = new T.Vector3(
        Math.random() - 0.5,
        Math.random() * 0.85,
        Math.random() - 0.5,
      )
        .addScaledVector(ray.ray.direction, -0.27)
        .multiplyScalar(4)
      m.position.copy(p)
      m.lookAt(v.copy(p).add(speed))
      scene.add(m)
      shots.push({ m, speed, life: 0.09 + Math.random() * 0.16 })
    }
  }
  const locked = () => document.pointerLockElement === canvas
  function clearInput() {
    keys.clear()
    pendingClick = false
    touches.clear()
    left = right = toggleAim = crouch = drag = tap = false
    stickX = stickY = mx = my = 0
    el('crouch').classList.remove('active')
    el('aim').classList.remove('active')
    el('move').firstElementChild.style.transform = ''
  }
  function instructions() {
    hint.textContent =
      coarse || locked() || !panel.hidden
        ? ''
        : noLock
          ? 'Drag to look · Click or hold F to fire · Right click to aim'
          : 'Click to capture mouse  ·  WASD move  ·  T tune'
  }
  function openPanel(help = false) {
    if (locked()) document.exitPointerLock()
    clearInput()
    panel.hidden = false
    el('controls').hidden = !help
    el('editor').hidden = help
    panel.querySelector('h2').textContent = help ? 'Controls' : 'Live tuning'
    el('tune').setAttribute('aria-expanded', String(!help))
    panel.scrollTop = 0
    el('close').focus()
    instructions()
  }
  function closePanel() {
    panel.hidden = true
    el('tune').setAttribute('aria-expanded', 'false')
    canvas.focus()
    instructions()
  }
  function reset() {
    Object.assign(s, fresh())
    clearInput()
    camera.position.set(0, 1.64, 5)
    vel.set(0, 0, 0)
    recordable = true
    start = finish = null
    pitch = -0.01
    yaw = foot = air = marker = message = sway = lift = 0
    grounded = true
    height = 1.64
    for (const item of range.items) item.cool = 0
    for (const { m } of shots) scene.remove(m)
    shots.length = 0
    el('mode').textContent = trial ? '10-hit drill' : 'Free practice'
    el('drill').hidden = !trial
    el('toast').textContent = ''
    instructions()
  }
  function changeMode() {
    trial = !trial
    reset()
  }
  el('mode').onclick = changeMode
  el('reset').onclick = reset
  el('tune').onclick = () => openPanel()
  el('close').onclick = closePanel
  el('help').onclick = () => openPanel(true)
  const reload = () => {
    if (finish === null) startReload(s)
  }
  function jump() {
    if (grounded) {
      air = 5.45
      grounded = false
    }
  }
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return
    if (!e.repeat && e.code === 'KeyT') {
      panel.hidden ? openPanel() : closePanel()
      return
    }
    if (!panel.hidden) {
      if (e.code === 'Escape') closePanel()
      return
    }
    if (['Space', 'KeyC', 'KeyW', 'KeyS', 'KeyA', 'KeyD'].includes(e.code))
      e.preventDefault()
    keys.add(e.code)
    if (e.repeat) return
    if (e.code === 'KeyX') reset()
    if (e.code === 'KeyG') changeMode()
    if (e.code === 'KeyR') reload()
    if (e.code === 'Space') jump()
  })
  document.addEventListener('keyup', (e) => keys.delete(e.code))
  document.addEventListener('pointerlockchange', () => {
    // Lock can already be observable to the first aim event before this
    // notification runs. Only an unlock should discard held controls.
    if (!locked()) clearInput()
    instructions()
  })
  document.addEventListener('pointerlockerror', () => {
    noLock = true
    instructions()
  })
  window.addEventListener('blur', clearInput)
  canvas.oncontextmenu = (e) => e.preventDefault()
  canvas.onpointerdown = (e) => {
    if (!panel.hidden) {
      closePanel()
      if (e.pointerType === 'touch') return
    }
    retryClick = finish !== null
    if (retryClick) {
      reset()
      return
    }
    if (e.pointerType === 'touch') {
      canvas.setPointerCapture(e.pointerId)
      touches.set(e.pointerId, [e.clientX, e.clientY])
      return
    }
    if (!locked() && !noLock && canvas.requestPointerLock) {
      lockX = e.clientX
      lockY = e.clientY
      canvas.requestPointerLock()?.catch(() => {
        noLock = true
        instructions()
      })
      return
    }
    if (!locked()) {
      pendingClick = e.button === 0
      drag = true
      canvas.setPointerCapture(e.pointerId)
    }
  }
  // Mouse events report each button even while the other one is held.
  canvas.onmousedown = (e) => {
    if (
      retryClick ||
      !panel.hidden ||
      finish !== null ||
      (!locked() && !noLock)
    )
      return
    if (e.button === 0 && locked()) left = tap = true
    if (e.button === 2) right = true
  }
  document.addEventListener('pointermove', (e) => {
    // Chromium can emit a synthetic warp to (0,0) when locking or resizing.
    if (
      locked() &&
      lockX > 0 &&
      lockY > 0 &&
      ((e.movementX === -lockX && e.movementY === -lockY) ||
        (e.movementX === lockX && e.movementY === lockY))
    )
      return
    if (drag && (e.movementX || e.movementY)) pendingClick = false
    const point = touches.get(e.pointerId)
    if (point) {
      mx += (e.clientX - point[0]) * 1.85
      my += (e.clientY - point[1]) * 1.85
      touches.set(e.pointerId, [e.clientX, e.clientY])
    } else if (locked() || drag) {
      mx += e.movementX
      my += e.movementY
    }
  })
  function release(e) {
    if (e.pointerType === 'touch') {
      touches.delete(e.pointerId)
      return
    }
    if (e.button === 0) {
      if (pendingClick && e.type !== 'pointercancel') tap = true
      pendingClick = false
      left = false
    }
    if (e.button === 2) right = false
    if (!e.buttons) drag = false
  }
  document.addEventListener('mouseup', release)
  document.addEventListener('pointerup', release)
  document.addEventListener('pointercancel', release)
  const pad = el('move')
  function stick(e) {
    const rect = pad.getBoundingClientRect(),
      x = (e.clientX - rect.left - rect.width / 2) / 44,
      y = (e.clientY - rect.top - rect.height / 2) / 44
    const length = Math.max(1, Math.hypot(x, y))
    stickX = x / length
    stickY = y / length
    pad.firstElementChild.style.transform =
      'translate(' + stickX * 38 + 'px,' + stickY * 38 + 'px)'
  }
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId)
    stick(e)
  }
  pad.onpointermove = (e) => {
    if (pad.hasPointerCapture(e.pointerId)) stick(e)
  }
  pad.onlostpointercapture = () => {
    stickX = stickY = 0
    pad.firstElementChild.style.transform = ''
  }
  el('fire').onpointerdown = (e) => {
    if (finish !== null) {
      reset()
      return
    }
    e.target.setPointerCapture(e.pointerId)
    left = tap = true
  }
  el('fire').onlostpointercapture = () => {
    left = false
  }
  el('aim').onclick = () => {
    toggleAim = !toggleAim
    el('aim').classList.toggle('active', toggleAim)
  }
  el('jump').onpointerdown = jump
  el('reload').onclick = reload
  el('crouch').onclick = () => {
    crouch = !crouch
    el('crouch').classList.toggle('active', crouch)
  }
  function size() {
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = gun.camera.aspect = innerWidth / innerHeight
    gun.camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', size)
  size()
  function view() {
    camera.fov =
      2 *
      T.MathUtils.radToDeg(
        Math.atan(
          Math.tan(rad(settings.fov) * 0.5) / (1 + s.aim * (settings.zoom - 1)),
        ),
      )
    camera.updateProjectionMatrix()
    camera.rotation.set(
      clamp(pitch + rad(s.up), -1.47, 1.47),
      yaw + rad(s.side),
      0,
    )
    camera.updateMatrixWorld()
  }
  function update(dt) {
    if (finish !== null) {
      s.lastShot = -Infinity
      s.kick = s.roll = s.reload = s.up = s.side = 0
      return
    }
    const fovScale = 1 + s.aim * (settings.zoom - 1),
      sens = rad(settings.sensitivity) / fovScale
    yaw -= mx * sens
    pitch = clamp(pitch - my * sens, -1.45, 1.45)
    sway = clamp(sway + mx * sens * 0.17, -0.049, 0.049) * Math.exp(-11 * dt)
    lift = clamp(lift + my * sens * 0.17, -0.049, 0.049) * Math.exp(-11 * dt)
    mx = my = 0
    s.swayX = sway
    s.swayY = lift
    const x = +keys.has('KeyD') - keys.has('KeyA') + stickX,
      z = +keys.has('KeyS') - keys.has('KeyW') + stickY
    const low = crouch || keys.has('KeyC')
    input.fire = left || tap || keys.has('KeyF')
    input.aim = right || toggleAim
    input.sprint =
      !low &&
      z < -0.35 &&
      (keys.has('ShiftLeft') || keys.has('ShiftRight') || stickY < -0.9)
    const speed =
      (settings.speed *
        (low ? 0.47 : 1) *
        (1 + s.run * 0.55) *
        (1 - s.aim * 0.48)) /
      Math.max(1, Math.hypot(x, z))
    vel.x = follow(
      vel.x,
      (x * Math.cos(yaw) + z * Math.sin(yaw)) * speed,
      16,
      dt,
    )
    vel.z = follow(
      vel.z,
      (z * Math.cos(yaw) - x * Math.sin(yaw)) * speed,
      16,
      dt,
    )
    const pos = camera.position
    let floor = 0
    for (const axis of ['x', 'z']) {
      const old = pos[axis]
      pos[axis] += dt * vel[axis]
      pos.x = clamp(pos.x, -8.15, 8.15)
      pos.z = clamp(pos.z, -36.25, 9.2)
      for (const b of course) {
        if (
          pos.x < b.min.x - 0.29 ||
          pos.x > b.max.x + 0.29 ||
          pos.z < b.min.z - 0.29 ||
          pos.z > b.max.z + 0.29
        )
          continue
        if (foot >= b.max.y - 0.02) floor = Math.max(floor, b.max.y)
        else {
          pos[axis] = old
          vel[axis] = 0
          break
        }
      }
    }
    air -= 15 * dt
    foot += air * dt
    if (foot <= floor) {
      if (!grounded) audio.step()
      foot = floor
      air = 0
      grounded = true
    } else grounded = false
    const old = s.phase
    s.phase += vel.length() * dt * 2.23
    s.step = follow(
      s.step,
      grounded ? vel.length() / settings.speed : 0,
      12,
      dt,
    )
    if (grounded && Math.floor(old / Math.PI) !== Math.floor(s.phase / Math.PI))
      audio.step()
    height = follow(height, low ? 1.06 : 1.64, 18, dt)
    pos.y =
      height +
      foot +
      Math.sin(2 * s.phase) * 0.014 * s.step * (1 - s.aim) * settings.bob
    range.update(s.time, dt)
    tick(
      s,
      settings,
      input,
      dt,
      (spread) => {
        view()
        for (const target of range.items) target.root.updateMatrixWorld(true)
        trace(spread)
      },
      audio.reload,
    )
    tap = false
  }
  function setText(id, value) {
    const node = el(id)
    if (node.textContent !== String(value)) node.textContent = value
  }
  function hud() {
    setText('hits', s.hits + (s.hits === 1 ? ' hit' : ' hits'))
    setText(
      'accuracy',
      (s.shots ? Math.round((s.hits / s.shots) * 100) : 0) + '% accuracy',
    )
    setText('mag', s.mag)
    setText(
      'weapon',
      s.reload ? 'RELOADING' : s.gate ? 'SPRINT' : 'K–04  /  AUTO',
    )
    const hide = s.reload > 0 || s.run > 0.6 || finish !== null
    el('reticle').style.opacity = hide ? 0 : 1 - s.aim
    el('reticle').style.setProperty(
      '--gap',
      8 + Math.min(40, (s.bloom + settings.spread * s.step * 0.42) * 8) + 'px',
    )
    el('dot').style.opacity = hide ? 0 : 1
    el('dot').classList.toggle('ads', s.aim > 0.8)
    el('hit').style.opacity = Math.max(0, marker * 9)
    if (message <= 0) setText('toast', '')
    if (trial) {
      const record = best[profile]
      const note =
        recordable && !changed() && record
          ? ' · Best ' + record.toFixed(2) + 's'
          : ''
      setText(
        'drill',
        finish !== null
          ? '10 hits in ' + finish.toFixed(2) + 's' + note + ' · Tap to retry'
          : start === null
            ? 'Fire to start' + note
            : s.hits + '/10 · ' + (s.time - start).toFixed(2) + 's',
      )
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInput()
      last = 0
    }
  })
  let last = 0,
    buffer = 0
  reset()
  range.update(0, 0)
  function frame(now) {
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
    last = now
    buffer += dt
    while (buffer >= stepTime) {
      update(stepTime)
      buffer -= stepTime
    }
    for (let i = shots.length - 1; i >= 0; i--) {
      const b = shots[i]
      b.life -= dt
      if (b.life <= 0) {
        scene.remove(b.m)
        shots.splice(i, 1)
      } else if (b.speed) {
        b.m.position.addScaledVector(b.speed, dt)
        b.speed.y -= dt * 8
      }
    }
    marker -= dt
    message -= dt
    view()
    hud()
    gun.update({ ...s, motion: settings.kick, step: s.step * settings.bob })
    range.shadows()
    renderer.clear()
    renderer.render(scene, camera)
    renderer.clearDepth()
    renderer.render(gun.scene, gun.camera)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
play().catch((error) => {
  console.error(error)
  hint.textContent = 'Range unavailable. Check WebGL 2 and reload to retry.'
})
