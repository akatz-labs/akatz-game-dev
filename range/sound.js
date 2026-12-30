// Short synthesized transients, mechanical clicks and steel impacts. No audio downloads.
export function sound(config) {
  let ctx, noise, bus
  function enable() {
    if (!window.AudioContext) return
    if (!ctx) {
      ctx = new AudioContext()
      bus = ctx.createGain()
      const compressor = ctx.createDynamicsCompressor()
      bus.connect(compressor).connect(ctx.destination)
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
      const a = noise.getChannelData(0)
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1
    }
    if (ctx.state === 'suspended') ctx.resume()
  }
  function pulse(freq, duration, amplitude, delay = 0, tail = 0) {
    if (!ctx || !config.volume) return
    const t = ctx.currentTime + delay,
      gain = ctx.createGain()
    bus.gain.value = config.volume
    gain.gain.setValueAtTime(amplitude, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    gain.connect(bus)
    if (tail) {
      const o = ctx.createOscillator()
      o.frequency.setValueAtTime(freq, t)
      o.frequency.exponentialRampToValueAtTime(tail, t + duration * 0.55)
      o.connect(gain)
      o.start(t)
      o.stop(t + duration)
    } else {
      const src = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter()
      src.buffer = noise
      filter.type = 'lowpass'
      filter.frequency.value = freq
      src.connect(filter).connect(gain)
      src.start(t, Math.random() * 0.32, duration)
    }
  }
  return {
    enable,
    shot() {
      pulse(9000, 0.092, 1.8)
      pulse(1240, 0.39, 1.9, 0.004)
      pulse(202, 0.185, 0.98, 0, 46)
      pulse(3300, 0.08, 0.53, 0.042)
      pulse(1090, 0.43, 0.56, 0.125)
      pulse(850, 0.54, 0.32, 0.21)
    },
    step() {
      pulse(570, 0.17, 0.36)
      pulse(2300, 0.085, 0.072, 0.03)
    },
    hit() {
      pulse(1640, 0.26, 0.24, 0.045, 1490)
      pulse(2670, 0.14, 0.09, 0.05, 2730)
    },
    reload(i) {
      pulse(i ? 2100 : 3700, 0.145, 0.85)
      pulse(880, 0.103, 0.88, 0.06)
      pulse(300, 0.09, 0.35, 0.05, 118)
    },
  }
}
