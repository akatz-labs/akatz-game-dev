import cues from './effects.json' with { type: 'json' }

// The build checks the Sound bank's canonical mono PCM layout. Copy it into
// the live context synchronously, while the tap still carries user activation.
function createBank(ctx, wav) {
  const samples = new DataView(
    wav.buffer,
    wav.byteOffset + 44,
    wav.byteLength - 44,
  )
  const buffer = ctx.createBuffer(1, samples.byteLength / 2, 48000)
  const channel = buffer.getChannelData(0)
  for (let i = 0; i < channel.length; i++) {
    channel[i] = samples.getInt16(i * 2, true) / 32768
  }
  return buffer
}

export function sound(config, wav, report) {
  const Context = window.AudioContext || window.webkitAudioContext
  let ctx,
    bank,
    bus,
    foot = 0,
    pending = null
  function status() {
    if (!Context) return report('Audio unavailable in this browser')
    if (!config.volume) return report('Muted')
    if (ctx?.state === 'running') return report('Audio active')
    report(ctx ? 'Tap to resume audio' : 'Tap to enable audio')
  }
  function open() {
    const context = new Context()
    const gain = context.createGain()
    gain.gain.value = config.volume
    const compressor = context.createDynamicsCompressor()
    compressor.threshold.value = -12
    compressor.ratio.value = 4
    compressor.attack.value = 0.003
    compressor.release.value = 0.18
    gain.connect(compressor).connect(context.destination)
    bank = createBank(context, wav)
    bus = gain
    ctx = context
    ctx.onstatechange = () => {
      status()
      if (ctx.state === 'running' && pending) {
        const replay = pending
        pending = null
        replay()
      }
    }
  }
  function enable() {
    if (!Context || !config.volume) return
    // iOS can keep a running context silent on its default audio route.
    // Request playback on the gesture that starts play, and again if the
    // system resets routing while the Web Audio clock is still running.
    try {
      const session = window.navigator.audioSession
      if (session && session.type !== 'playback') session.type = 'playback'
    } catch {
      // Embedded browsers may expose a read-only session. Still try Web Audio.
    }
    if (ctx?.state === 'running') return
    try {
      if (!ctx || ctx.state === 'closed') open()
      // A mobile browser can defer an earlier resume until touchend or click.
      // Retry directly inside the new gesture, even if that promise is pending.
      if (ctx.state !== 'running') {
        ctx.resume().then(status, status)
        // Start a silent sample during the gesture. The next animation frame
        // that actually fires the weapon can fall outside user activation.
        const primer = ctx.createBufferSource()
        primer.buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
        primer.connect(ctx.destination)
        primer.start()
      }
      status()
    } catch {
      report('Audio blocked · tap to retry')
    }
  }
  function volume() {
    if (!config.volume) pending = null
    if (bus) bus.gain.setTargetAtTime(config.volume, ctx.currentTime, 0.009)
    status()
  }
  function play(id, gain, rate = 1, delay = 0) {
    if (ctx?.state !== 'running' || !config.volume) return
    const source = ctx.createBufferSource(),
      level = ctx.createGain()
    source.buffer = bank
    source.playbackRate.value = rate
    level.gain.value = gain
    source.connect(level).connect(bus)
    const [start, length] = cues[id]
    source.start(ctx.currentTime + delay, start, length)
  }
  // A held trigger must not stack a burst of sounds on a paused clock.
  // Keep the latest direct action until audio starts. Skip stale ambience.
  function whenReady(action) {
    if (!ctx || !config.volume) return
    pending = ctx.state === 'running' ? null : action
    if (!pending) action()
  }
  function fire() {
    play('shot', 1.18, 0.968 + Math.random() * 0.064)
  }
  return {
    enable,
    test() {
      enable()
      whenReady(() => play('steel', 0.65))
    },
    volume,
    shot() {
      whenReady(fire)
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
