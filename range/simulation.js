export const presets = {
  Classic: {
    rpm: 750,
    ads: 185,
    ready: 165,
    reload: 1620,
    climb: 1.05,
    drift: 0.36,
    recovery: 9,
    kick: 1.2,
    spread: 1.22,
    bloom: 0.35,
    zoom: 1.42,
    fov: 67,
    speed: 4.9,
    sensitivity: 0.12,
    bob: 1,
    volume: 0.55,
  },
  Swift: {
    rpm: 920,
    ads: 127,
    ready: 97,
    reload: 1330,
    climb: 0.76,
    drift: 0.54,
    recovery: 11,
    kick: 0.72,
    spread: 1.6,
    bloom: 0.46,
    zoom: 1.27,
    fov: 74,
    speed: 5.8,
    sensitivity: 0.14,
    bob: 0.84,
    volume: 0.5,
  },
  Heavy: {
    rpm: 510,
    ads: 284,
    ready: 264,
    reload: 2120,
    climb: 2.14,
    drift: 0.28,
    recovery: 6,
    kick: 2.3,
    spread: 0.93,
    bloom: 0.28,
    zoom: 1.72,
    fov: 63,
    speed: 4.25,
    sensitivity: 0.1,
    bob: 1.24,
    volume: 0.65,
  },
}
export const sliders = [
  [
    'Handling',
    ['rpm', 'Fire rate', 300, 1200, 10, ' rpm'],
    ['ads', 'Aim time', 60, 600, 1, ' ms'],
    ['ready', 'Sprint to fire', 0, 500, 1, ' ms'],
    ['reload', 'Reload time', 600, 3200, 10, ' ms'],
  ],
  [
    'Recoil & spread',
    ['climb', 'Vertical kick', 0, 4, 0.01, '°'],
    ['drift', 'Lateral kick', 0, 2, 0.01, '°'],
    ['recovery', 'Return speed', 1, 25, 0.5, ' /s'],
    ['kick', 'Weapon motion', 0, 4, 0.01, '×'],
    ['spread', 'Hip spread', 0, 5, 0.01, '°'],
    ['bloom', 'Burst spread', 0, 2, 0.01, '°'],
  ],
  [
    'View & movement',
    ['fov', 'Vertical FOV', 45, 100, 1, '°'],
    ['zoom', 'Aim zoom', 1, 3, 0.01, '×'],
    ['sensitivity', 'Look speed', 0.01, 0.5, 0.01, '°/px'],
    ['speed', 'Move speed', 2, 9, 0.05, ' m/s'],
    ['bob', 'Stride motion', 0, 2, 0.01, '×'],
    ['volume', 'Sound', 0, 1, 0.01, ''],
  ],
]
export const stepTime = 1 / 120
export function fresh() {
  return {
    time: 0,
    next: 0,
    aim: 0,
    run: 0,
    gate: 0,
    mag: 30,
    reload: 0,
    shots: 0,
    hits: 0,
    lastShot: -Infinity,
    up: 0,
    side: 0,
    kick: 0,
    roll: 0,
    bloom: 0,
    phase: 0,
    step: 0,
    swayX: 0,
    swayY: 0,
  }
}
export const follow = (v, to, speed, dt) =>
  to + (v - to) * Math.exp(-dt * speed)
// Measured on the 1.65 s Kestrel clip. Store phase so timing follows the slider.
const reloadCues = [
  [0.35 / 1.65, 'release'],
  [1.15 / 1.65, 'seat'],
  [1.29 / 1.65, 'bolt'],
]
export function startReload(s) {
  if (s.reload || s.mag === 30) return false
  s.reload = 0.00001
  return true
}
export function tick(s, c, input, dt, fire, rack) {
  s.time += dt
  const aiming = input.aim && !s.reload
  const running = input.sprint && !input.aim && !input.fire && !s.reload
  s.gate = running ? c.ready * 0.001 : Math.max(0, s.gate - dt)
  s.run = follow(s.run, +running, 17, dt)
  s.aim = Math.max(
    0,
    Math.min(1, s.aim + ((aiming ? 1 : -1) * dt * 1000) / c.ads),
  )
  const decay = Math.exp(-c.recovery * dt)
  s.up *= decay
  s.side *= decay
  s.bloom *= decay
  s.kick *= Math.exp(-dt * 24)
  s.roll *= Math.exp(-dt * 21)

  if (s.reload) {
    const prev = s.reload
    s.reload += (dt * 1000) / c.reload
    for (const [marker, cue] of reloadCues) {
      if (prev < marker && s.reload >= marker) rack(cue)
    }
    if (s.reload >= 1) {
      s.mag = 30
      s.reload = 0
    }
  }
  if (
    input.fire &&
    s.mag &&
    !s.reload &&
    s.gate === 0 &&
    s.time + 1e-9 >= s.next
  ) {
    const delay = 60 / c.rpm
    s.next = (s.time - s.next < dt ? s.next : s.time) + delay
    s.mag--
    s.shots++
    s.lastShot = s.time
    fire(
      (1 - s.aim) * c.spread * (1 + s.step * 0.42) +
        s.bloom * (1 - 0.8 * s.aim),
    )
    s.up += c.climb
    s.side += (Math.random() * 2 - 1) * c.drift
    s.bloom += c.bloom
    s.kick += 0.049 * c.kick
    s.roll += (Math.random() - 0.5) * 0.079 * c.kick
    if (!s.mag) startReload(s)
  }
}
