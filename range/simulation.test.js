import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  fresh,
  presets,
  sliders,
  stepTime,
  startReload,
  tick,
} from './simulation.js'
const classic = presets.Classic
function run() {
  const s = fresh(),
    shots = [],
    sounds = []
  function advance(count, input = {}, config = classic) {
    for (let i = 0; i < count; i++) {
      tick(
        s,
        config,
        input,
        stepTime,
        (spread) => shots.push({ spread, time: s.time, kick: s.up }),
        (cue) => sounds.push(cue),
      )
    }
  }
  return { s, shots, sounds, advance }
}
test('every profile can be represented exactly in the tuning drawer', () => {
  for (const profile of Object.values(presets)) {
    for (const [, ...entries] of sliders)
      for (const [key, , low, high, step] of entries) {
        const value = profile[key],
          position = (value - low) / step
        assert.ok(
          value >= low &&
            value <= high &&
            Math.abs(Math.round(position) - position) < 1e-8,
          key,
        )
      }
  }
})
test('a sustained burst carries the partial tick at different frame rates', () => {
  for (const fps of [30, 60, 144]) {
    const { s, shots, advance } = run()
    let ticks = 0
    for (let frame = 1; frame <= fps; frame++) {
      const due = Math.floor(frame / (fps * stepTime))
      advance(due - ticks, { fire: true })
      ticks = due
    }
    assert.equal(s.mag, 17)
    assert.equal(shots.length, 13)
    shots.forEach(({ time }, i) =>
      assert.ok(Math.abs(time - (stepTime + i * 0.08)) < stepTime),
    )
    advance(120)
    advance(2, { fire: true })
    assert.equal(shots.length, 14)
  }
})
test('sprint delays the held trigger and discards released taps', () => {
  const { advance, shots } = run()
  advance(22, { sprint: true })
  advance(19, { sprint: true, fire: true })
  assert.equal(shots.length, 0)
  advance(1, { sprint: true, fire: true })
  assert.equal(shots.length, 1)
  advance(22, { sprint: true })
  advance(1, { fire: true })
  advance(30)
  assert.equal(shots.length, 1)
})
test('reversible zoom and pre-kick aim, with independent cosmetic motion', () => {
  for (const kick of [0, 2]) {
    const { s, shots, advance } = run()
    advance(10, { aim: true })
    const prev = s.aim
    advance(1)
    assert.ok(s.aim < prev && s.aim > 0)
    advance(14, { aim: true })
    assert.equal(s.aim, 1)
    advance(1, { fire: true, aim: true }, { ...classic, kick })
    assert.equal(shots[0].kick, 0)
    assert.equal(shots[0].spread, 0)
    assert.equal(s.kick, 0.049 * kick)
    advance(30)
    assert.ok(
      Math.abs(s.up - classic.climb * Math.exp(-0.25 * classic.recovery)) <
        1e-8,
    )
  }
})
test('empty magazine reload crosses each cue once and gates fire', () => {
  const { s, sounds, advance } = run()
  assert.equal(startReload(s), false)
  advance(280, { fire: true })
  assert.equal(s.mag, 0)
  assert.ok(s.reload > 0)
  assert.equal(startReload(s), false)
  advance(190, { fire: true })
  assert.equal(s.shots, 30)
  assert.deepEqual(sounds, ['release', 'seat', 'bolt'])
  advance(6, { fire: true })
  assert.equal(s.mag, 29)
  assert.equal(s.shots, 31)
})

test('the final shot owns a timestamp even on the automatic reload tick', () => {
  const { advance, s } = run()
  s.mag = 1
  advance(1, { fire: true })
  assert.equal(s.lastShot, s.time)
  assert.equal(s.mag, 0)
  assert.ok(s.reload > 0)
  advance(1)
  assert.ok(s.lastShot < s.time)
})

test('manual reload cues follow normalized clip phase at both timing extremes', () => {
  for (const reload of [600, 3200]) {
    const { s, advance, sounds } = run()
    advance(1, { fire: true })
    assert.equal(startReload(s), true)
    for (const [index, marker] of [0.35, 1.15, 1.29].entries()) {
      const phase = marker / 1.65
      while (sounds.length === index && s.reload > 0)
        advance(1, {}, { ...classic, reload })
      assert.equal(sounds.length, index + 1)
      assert.ok(
        s.reload >= phase && s.reload - phase <= (stepTime * 1000) / reload,
      )
    }
    assert.deepEqual(sounds, ['release', 'seat', 'bolt'])
  }
})
