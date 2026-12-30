import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { sound } from './sound.js'
import cues from './effects.json' with { type: 'json' }

const wav = readFileSync(new URL('./assets/effects.wav', import.meta.url))

test('touch retries a blocked start and recovers interrupted audio without stacking shots', async (t) => {
  const played = []
  const config = { volume: 0 }
  const audioSession = { type: 'auto' }
  let ctx, label, routeAtOpen
  const connect = (target) => target
  class Context {
    state = 'suspended'
    sampleRate = 44100
    currentTime = 0
    attempts = 0
    constructor() {
      routeAtOpen = audioSession.type
      ctx = this
    }
    async resume() {
      if (++this.attempts === 1) throw Error('Waiting for touchend')
      this.state = 'running'
      this.onstatechange()
    }
    createBuffer(channels, length, rate) {
      const samples = new Float32Array(length)
      return { rate, samples, getChannelData: () => samples }
    }
    createGain() {
      return { gain: { setTargetAtTime() {} }, connect }
    }
    createDynamicsCompressor() {
      return { threshold: {}, ratio: {}, attack: {}, release: {}, connect }
    }
    createBufferSource() {
      return {
        connect,
        playbackRate: {},
        start(time, offset, length) {
          if (this.buffer.samples.length === 1) return // Silent unlock sample
          played.push({ buffer: this.buffer, cue: [offset, length] })
        },
      }
    }
  }
  globalThis.window = { AudioContext: Context, navigator: { audioSession } }
  t.after(() => delete globalThis.window)
  const audio = sound(config, wav, (message) => {
    label = message
  })
  audio.enable()
  assert.equal(audioSession.type, 'auto')
  assert.equal(ctx, undefined)

  config.volume = 0.55
  audio.enable()
  assert.equal(routeAtOpen, 'playback')
  await Promise.resolve()
  assert.equal(label, 'Tap to resume audio')
  audio.shot()
  audio.shot()
  audio.step()
  assert.equal(played.length, 0)
  audio.enable()
  assert.equal(label, 'Audio active')
  assert.deepEqual(
    played.map((p) => p.cue),
    [cues.shot],
  )
  const { rate, samples } = played[0].buffer
  assert.equal(rate, 48000)
  assert.equal(samples.length, (wav.length - 44) / 2)
  assert.ok(samples.some((n) => n > 0.1))
  assert.ok(samples.some((n) => n < -0.1))
  // The platform may reset routing even if the Web Audio clock is running.
  audioSession.type = 'auto'
  audio.enable()
  assert.equal(audioSession.type, 'playback')
  assert.equal(played.length, 1)

  ctx.state = 'interrupted'
  audioSession.type = 'auto'
  audio.enable()
  assert.equal(audioSession.type, 'playback')
  assert.equal(ctx.state, 'running')
  audio.test()
  assert.deepEqual(played[1].cue, cues.steel)

  config.volume = 0
  audio.volume()
  audio.shot()
  assert.equal(label, 'Muted')
  assert.equal(played.length, 2)

  const old = ctx
  old.state = 'closed'
  config.volume = 0.55
  window.navigator.audioSession = Object.freeze({ type: 'auto' })
  audio.enable()
  assert.notEqual(ctx, old)
  delete window.navigator.audioSession
  audio.enable()
  audio.reload('bolt')
  assert.deepEqual(played[2].cue, cues.bolt)
})
