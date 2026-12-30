import cues from './effects.json' with { type: 'json' }

// Load the Sound effects bank with the scene. Decode it before the first user
// gesture without opening a live audio output on a suspended browser tab.
export function sound(config) {
  let ctx,
    bank,
    bus,
    foot = 0
  async function load() {
    if (!window.AudioContext || !window.OfflineAudioContext) return
    try {
      const response = await fetch('assets/effects.wav')
      if (!response.ok) throw Error('HTTP ' + response.status)
      const decoder = new OfflineAudioContext(1, 1, 48000)
      bank = await decoder.decodeAudioData(await response.arrayBuffer())
    } catch (error) {
      console.warn('Effects unavailable. The range will stay playable.', error)
    }
  }
  function enable() {
    if (!bank) return
    if (!ctx) {
      ctx = new AudioContext({ latencyHint: 'interactive' })
      bus = ctx.createGain()
      bus.gain.value = config.volume
      const compressor = ctx.createDynamicsCompressor()
      compressor.threshold.value = -12
      compressor.ratio.value = 4
      compressor.attack.value = 0.003
      compressor.release.value = 0.18
      bus.connect(compressor).connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume()
  }
  function volume() {
    if (bus) bus.gain.setTargetAtTime(config.volume, ctx.currentTime, 0.009)
  }
  function play(id, gain, rate = 1, delay = 0) {
    if (!ctx || !config.volume) return
    const source = ctx.createBufferSource(),
      level = ctx.createGain()
    source.buffer = bank
    source.playbackRate.value = rate
    level.gain.value = gain
    source.connect(level).connect(bus)
    const [start, length] = cues[id]
    source.start(ctx.currentTime + delay, start, length)
  }
  return {
    enable() {
      enable()
      volume()
    },
    load,
    volume,
    shot() {
      play('shot', 1.18, 0.968 + Math.random() * 0.064)
    },
    hit(distance) {
      play('steel', 0.54, 0.97 + Math.random() * 0.07, 0.025 + distance / 343)
    },
    step() {
      play('step' + (foot++ % 4), 0.19, 0.94 + Math.random() * 0.12)
    },
    reload(cue) {
      play(cue, cue === 'seat' ? 0.48 : 0.32, 0.97 + Math.random() * 0.05)
    },
  }
}
