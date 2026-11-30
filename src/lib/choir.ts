export type TChoir = {
  set: (on: boolean) => void
  agitate: (v: number) => void
}

type TVoice = [frequency: number, type: OscillatorType, gain: number]

const DRONE: TVoice[] = [
  [55, 'sine', 0.5],
  [55.25, 'sawtooth', 0.18],
  [82.4, 'sawtooth', 0.12],
  [110.3, 'sine', 0.25],
  [164.6, 'triangle', 0.08],
]
const FORMANTS_HZ = [730, 1090, 2440]
const VOICES_HZ = [110, 110.7, 109.4]

const MASTER_GAIN = 0.28
const VOWEL_GAIN = 0.22
const FADE_IN_S = 1.2
const FADE_OUT_S = 0.4
const CUTOFF_HZ = 320
const CUTOFF_CALM_HZ = 280
const CUTOFF_RANGE_HZ = 900
const CUTOFF_GLIDE_S = 0.3
const LFO_HZ = 0.07
const LFO_DEPTH_HZ = 120

export function createChoir() {
  const A = new AudioContext()

  const out = new GainNode(A, { gain: 0 })
  out.connect(A.destination)

  const lp = new BiquadFilterNode(A, { type: 'lowpass', frequency: CUTOFF_HZ, Q: 4 })
  lp.connect(out)
  tone(LFO_HZ, 'sine', LFO_DEPTH_HZ).connect(lp.frequency)
  for (const [f, type, v] of DRONE) tone(f, type, v).connect(lp)

  const vowel = new GainNode(A, { gain: VOWEL_GAIN })
  vowel.connect(out)
  FORMANTS_HZ.forEach((frequency, i) => {
    const bp = new BiquadFilterNode(A, { type: 'bandpass', frequency, Q: 9 })
    bp.connect(vowel)
    for (const f of VOICES_HZ) tone(f, 'sawtooth', 0.3 / (i + 1)).connect(bp)
  })

  return {
    set(on) {
      void A.resume()
      out.gain.cancelScheduledValues(A.currentTime)
      out.gain.setTargetAtTime(on ? MASTER_GAIN : 0, A.currentTime, on ? FADE_IN_S : FADE_OUT_S)
    },
    agitate(v) {
      lp.frequency.setTargetAtTime(
        CUTOFF_CALM_HZ + v * CUTOFF_RANGE_HZ,
        A.currentTime,
        CUTOFF_GLIDE_S,
      )
    },
  } satisfies TChoir

  function tone(frequency: number, type: OscillatorType, gain: number) {
    const o = new OscillatorNode(A, { frequency, type })
    const amp = new GainNode(A, { gain })
    o.connect(amp)
    o.start()
    return amp
  }
}
