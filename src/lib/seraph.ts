export const Status = {
  Calm: 'calm',
  Watching: 'watching',
  Agitated: 'agitated',
  Curious: 'curious',
  Staring: 'contact',
  Hiding: 'hiding',
  Asleep: 'asleep',
} as const

export type TStatus = (typeof Status)[keyof typeof Status]

export type TSeraphOptions = { hidden?: boolean }

export type TReading = {
  status: TStatus
  eyes: number
  total: number
  az: number
  v: number
  noise: boolean
}

export type TVec3 = [number, number, number]

export type TRing = {
  r: number
  tx: number
  ty: number
  wx: number
  wy: number
  sp: number
  n: number
  ph: number
  ax: number
  ay: number
}

export type TBlinker = {
  blink: number
  next: number
}

export type TEye = TBlinker & {
  ring: TRing
  a: number
}

type TPoint = { x: number; y: number }

type TGaze = TBlinker & {
  lx: number
  ly: number
  glance: TPoint
  glanceUntil: number
  nextGlance: number
  lid: number
  delay: number
  flinch: number
  sx: number
  sy: number
  r: number
  pupil: number
  mox: number
  moy: number
  nextMicro: number
  veil: number
}

type TLiveEye = TEye & TGaze

type TItem =
  { kind: 'dot'; p: TVec3 } | { kind: 'eye'; p: TVec3; eye: TLiveEye } | { kind: 'core'; p: TVec3 }

type TOrbit = { a: number; b: number; tilt: number; sp: number; n: number }

type TGlitch = (typeof Glitch)[keyof typeof Glitch]

type TRegion = { x: number; y: number; w: number; h: number }

type TBox = { l: number; t: number; r: number; b: number }

type TFeather = { step: number; barb: number; rachis: number; contour: number }

type TSprite = { c: HTMLCanvasElement; x: number; y: number; w: number; h: number }

type TOrientationPermission = { requestPermission?: () => Promise<PermissionState> }

export const TAU = Math.PI * 2
const Glitch = { Block: 'block', Split: 'split', Gaze: 'gaze' } as const
export const MAX_DPR = 2
const MOBILE_WIDTH = 600
const MOBILE_GUTTER_PX = 16
const MOBILE_REACH = 1.45
const MOBILE_LIFT = 1.75
const MOBILE_GAP_PX = 12
const MOBILE_CLEAR = 1.1
const SCROLL_GAIN = 3
const EYE_MIN_PX = 6
const WANDER_X = 0.13
const WANDER_Y = 0.09
const PARALLAX_PX = 18
const PARALLAX_ORBIT = 2.5
const PARALLAX_GAUGE = 0.5
const PARALLAX_RATE = 6
const DRAG_MIN = 0.35
const DRAG_MAX = 1.7
const DRAG_HOLD_MS = 100
const SPIN_FRICTION = 1.2
const SPIN_MAX = 12
const FLING_BUZZ = 3
const BUZZ_MS = 8
const SNAP_AT = 0.9
const SHAKE_DELTA = 28
const WRATH_POKES = 3
const WRATH_WINDOW_MS = 2000
const WRATH_S = 3.3
const WRATH_SPIN = 8
const SETTLE_S = 1.5
const WRATH_FADE = 0.75
const GLITCH_MIN_S = 3
const GLITCH_SPAN_S = 2
const GLITCH_POOL = [Glitch.Block, Glitch.Split, Glitch.Block, Glitch.Split, Glitch.Gaze]
const GLITCH_S = { block: 0.35, split: 0.35, gaze: 2.2 } satisfies Record<TGlitch, number>
const GLITCH_REACH = 1.32
const GLITCH_PAD_PX = 24
const VOICE_SCALE = 0.12
const VOICE_MIN_PX = 18
const VOICE_TRACKING = 0.08
const CAPTION_MARGIN_PX = 16
const FLICKER_HZ = 12
const SWAP_P = 0.025
const JITTER_P = 0.05
const DROP_P = 0.012
const JITTER_PX = 1.5
const LOUD = 4
const SLICE_PX = 3
const FRINGE_PX = 2
const FRINGE_ALPHA = 0.6
const MULTIOCULAR = 'ꙮ'
const LOOKALIKES: Record<string, string> = {
  A: 'Α',
  B: 'Β',
  E: 'Ε',
  F: 'Ϝ',
  I: 'Ι',
  N: 'Ν',
  O: MULTIOCULAR,
  R: 'Я',
  S: 'Ѕ',
  T: 'Τ',
  Y: 'Υ',
}
const BLOCK_PX = 12
const BLOCK_SLICES = 14
const BLOCK_SPREAD = 1.1
const BLOCK_RUN = 6
const BLOCK_SHIFT = 3
const BLOCK_PIXEL = 6
const BLOCK_PIXELATE = 0.5
const BLOCK_DISPLACE = 0.93
const BLOCK_ALPHA = 0.85
const SPLIT_PX = 6
const SPLIT_ALPHA = 0.7
const SPLIT_CONTRAST = 2
const GAZE_FAR = 3
const PANIC_S = 2.5
const SOOTHE_S = 2.5
export const MAX_FRAME_S = 0.05
const BLINK_S = 0.18
export const CALM_AFTER_S = 3.5
const AGITATED_AT = 0.35
export const MAX_SPEED_PX_S = 2500
export const REDUCED_PACE = 0.2
export const RING_SEGMENTS = 90
export const GAUGE_TICKS = 120
export const GAUGE_MAJOR_EVERY = 10
const GAUGE_DRIFT = 0.02
const AZ_LABEL_PX = 9
const AZ_INSET_PX = 12
const STUB = 0.2
const OPEN_AT = 0.5
const SHUT_EARLY = 1.5
const ORBIT_STARE = 0.35
const OPEN_EARLY = 1.2
const SHUT_RATE = 20
export const FOLLOW_LIMIT_PX = 20
export const CALM_MESSAGE = 'BE NOT AFRAID'
const STARE_MESSAGE = 'I SEE YOU'
const GLANCE_AFTER_S = 1.2
const SACCADE_RATE = 28
const PURSUIT_RATE = 10
const LID_OPEN_RATE = 10
const LID_CLOSE_RATE = 3
const WAKE_SPREAD_S = 0.9
const FLINCH_S = 0.6
const ATTENTION_S = 1.2
const STARE_S = 3
const STARE_RATE = 2
const NIGHT_FROM_H = 23
const NIGHT_TO_H = 6
const NIGHT_LID = 0.55
const TILT_RANGE_DEG = 30
const TILT_MOVE_PX = 8
const HIT_SLOP_PX = 10
const PUPIL_CURIOUS = 0.75
const PUPIL_STARE = 0.85
const PUPIL_RATE = 4
const MICRO_PX = 1.5
const TEXT_NOTICE_PX = 12
const TEXT_SHUT_PX = 8
const VEIL_RATE = 8
const VEIL_FADE = 0.6
const DOT_VEIL = 0.25
const SKIP_TEXT = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT'])
const LID_SAG = 0.35
const WINGS = 6
const WING_FEATHERS = 8
const WING_ROOT = 0.2
const WING_LEN = 0.9
const WING_SPREAD = 0.085
const WING_BEND = -0.22
const WING_LINE = 0.8
const WING_TURN = TAU / 50
const WING_SPIN_AG = 6
const WING_BREATH = 0.03
const WING_BREATH_RATE = 1.3
const WING_PAD = 1.15
const BARB_ANGLE = 0.55
const CLOSE_NEAR = 0.3
const CLOSE_FAR = 1.6
const CLOSE_RATE = 10
const OPEN_RATE = 1.5
const FOLD = Math.PI / 2
const PIVOT = 0.52
const SHUTTER = 0.95
const PEEK = 0.45
const GAP_WIDTH = 0.55
const PEEK_RANGE = 0.5
const AIM_RATE = 4
const CLOSED_SPIN = 0.85
const STARE_RADIUS = 0.25
const HIDING_AT = 0.6
const PRIMARY = { step: 2.8, barb: 0.13, rachis: 0.5, contour: 0.55 } satisfies TFeather
const COVERT = { step: 2.4, barb: 0.12, rachis: 0.35, contour: 0.55 } satisfies TFeather

export const degrees = (turns: number) => Math.round((((turns % 1) + 1) % 1) * 360) % 360
const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))
const ORBITS = [
  { a: 0.5, b: 0.2, tilt: -0.5, sp: 0.012, n: 14 },
  { a: 0.8, b: 0.38, tilt: 0.35, sp: -0.008, n: 20 },
  { a: 1.15, b: 0.55, tilt: -0.15, sp: 0.005, n: 28 },
] satisfies TOrbit[]
const ORBIT_DOT_PX = 9
const ORBIT_BASE = 0.05
const ORBIT_GLOW = 0.7
const ORBIT_TWIST = 0.2
const ORBIT_EYE = 0.07
const REVEAL_PX = 220

const hash = (i: number, k: number, salt: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7 + salt * 74.7) * 43758.5453
  return x - Math.floor(x)
}
const vane = (u: number) => Math.max(0, Math.sin(Math.PI * u ** 1.35)) ** 0.75

export function rot(x: number, y: number, z: number, ax: number, ay: number, az: number): TVec3 {
  let c = Math.cos(az)
  let s = Math.sin(az)
  ;[x, y] = [x * c - y * s, x * s + y * c]
  c = Math.cos(ax)
  s = Math.sin(ax)
  ;[y, z] = [y * c - z * s, y * s + z * c]
  c = Math.cos(ay)
  s = Math.sin(ay)
  ;[x, z] = [x * c + z * s, -x * s + z * c]
  return [x, y, z]
}

export function openness(e: TBlinker, dt: number) {
  e.next -= dt
  if (e.next <= 0 && e.blink <= 0) {
    e.blink = BLINK_S
    e.next = 2 + Math.random() * 7
  }
  if (e.blink <= 0) return 1

  e.blink -= dt
  return Math.abs(1 - 2 * (1 - e.blink / BLINK_S))
}

export function createRings() {
  return [
    { r: 1.0, tx: 1.2, ty: 0.3, wx: 0.11, wy: 0.07, sp: 0.35, n: 8, ph: 0, ax: 0, ay: 0 },
    { r: 0.8, tx: 0.2, ty: 1.1, wx: -0.08, wy: 0.13, sp: -0.5, n: 6, ph: 1, ax: 0, ay: 0 },
    { r: 0.62, tx: 0.9, ty: -0.6, wx: 0.15, wy: -0.05, sp: 0.7, n: 4, ph: 2, ax: 0, ay: 0 },
  ]
}

function feather(g: CanvasRenderingContext2D, L: number, W: number, o: TFeather) {
  const top: number[][] = []
  const bot: number[][] = []
  const reach = 1 / Math.sin(BARB_ANGLE)
  for (let x = L * 0.12; x <= L; x += o.step) {
    const u = x / L
    const y = WING_BEND * L * u * (1 - u)
    const th = Math.atan(WING_BEND * (1 - 2 * u))
    const wt = W * 0.42 * vane(u) * reach
    const wb = W * vane(u) * reach
    top.push([x, y, x + Math.cos(th - BARB_ANGLE) * wt, y + Math.sin(th - BARB_ANGLE) * wt])
    bot.push([x, y, x + Math.cos(th + BARB_ANGLE) * wb, y + Math.sin(th + BARB_ANGLE) * wb])
  }

  g.beginPath()
  g.moveTo(0, 0)
  for (const p of top) g.lineTo(p[2], p[3])
  g.lineTo(L, 0)
  for (const p of bot.toReversed()) g.lineTo(p[2], p[3])
  g.closePath()
  g.globalAlpha = 1
  g.fill()
  g.globalAlpha = o.contour
  g.stroke()

  barbs(g, top, o.barb)
  barbs(g, bot, o.barb * 1.8)

  g.globalAlpha = o.rachis
  g.beginPath()
  g.moveTo(0, 0)
  g.quadraticCurveTo(L * 0.5, L * WING_BEND * 0.5, L, 0)
  g.stroke()
}

function barbs(g: CanvasRenderingContext2D, side: number[][], alpha: number) {
  g.globalAlpha = alpha
  g.beginPath()
  for (const [x, y, ex, ey] of side) {
    g.moveTo(x, y)
    g.lineTo(ex, ey)
  }
  g.stroke()
}

function fan(
  g: CanvasRenderingContext2D,
  count: number,
  spread: number,
  length: number,
  width: number,
  taper: number,
  o: TFeather,
) {
  for (let j = 0; j < count; j++) {
    const off = j - (count - 1) / 2
    const L = length * (1 - Math.abs(off) * taper) * (1 - off * 0.03)
    g.save()
    g.rotate(off * spread)
    feather(g, L, L * width, o)
    g.restore()
  }
}

function wingSprite(S: number, dpr: number, ink: string, bg: string) {
  const reach = S * (WING_ROOT + WING_LEN) * WING_PAD
  const x = -reach * 0.1
  const y = -reach * 0.6
  const w = reach * 1.1
  const h = reach * 1.2
  const c = document.createElement('canvas')
  c.width = Math.ceil(w * dpr)
  c.height = Math.ceil(h * dpr)
  const g = c.getContext('2d')
  if (!g) return null

  g.setTransform(dpr, 0, 0, dpr, -x * dpr, -y * dpr)
  g.strokeStyle = ink
  g.fillStyle = bg
  g.lineWidth = WING_LINE
  g.translate(S * WING_ROOT, 0)
  const L = S * WING_LEN
  fan(g, WING_FEATHERS, WING_SPREAD, L, 0.12, 0.05, PRIMARY)
  fan(g, WING_FEATHERS + 2, WING_SPREAD * 0.8, L * 0.48, 0.3, 0.03, COVERT)
  fan(g, WING_FEATHERS - 1, WING_SPREAD * 0.9, L * 0.3, 0.32, 0.03, COVERT)
  return { c, x, y, w, h } satisfies TSprite
}

export function seraph(
  cv: HTMLCanvasElement,
  onTick: (reading: TReading) => void,
  { hidden = false }: TSeraphOptions = {},
) {
  const g = cv.getContext('2d')
  if (!g) return

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = matchMedia('(pointer: coarse)').matches
  const dark = matchMedia('(prefers-color-scheme: dark)')
  const col = { bg: '', ink: '', acc: '', voice: '', mono: '' }
  const rings = createRings()
  const eyes: TLiveEye[] = rings.flatMap((ring) =>
    Array.from({ length: ring.n }, (_, k) => ({
      ...createGaze(Math.random() * 6),
      ring,
      a: (k / ring.n) * TAU,
    })),
  )
  const core = createGaze(3)
  core.delay = 0
  const orbits = ORBITS.map((o) => ({
    ...o,
    ph: Math.random() * TAU,
    eyes: Array.from({ length: o.n }, () => createGaze(Math.random() * 6)),
  }))
  const watchers: TGaze[] = [core, ...eyes, ...orbits.flatMap((o) => o.eyes)]

  let W = 0
  let H = 0
  let S = 200
  let mx = innerWidth * 0.4
  let my = innerHeight * 0.4
  let lmx = mx
  let lmy = my
  let sv = 0
  let lastMove = performance.now()
  let last = performance.now()
  let T = 0
  let msg = 0
  let raf = 0
  let away = false
  let wakeAt = performance.now()
  let lidCap = nightCap()
  let focusEl: Element | null = null
  let attention: TPoint | null = null
  let attentionUntil = 0
  let stareTime = 0
  let stareK = 0
  let wrathK = 0
  let glare = 0
  let fury = 0
  let tiltBase: number | null = null
  let tiltAsked = false
  let scrolled = 0
  let tiltX = 0
  let tiltY = 0
  let parX = 0
  let parY = 0
  let dragA: number | null = null
  let dragT = 0
  let spinV = 0
  let ox = 0
  let oy = 0
  let snapped = false
  let panicUntil = 0
  let lastAcc: TVec3 | null = null
  let pokes: number[] = []
  let wrathAt = -Infinity
  let boxes: TBox[] = []
  let textBottom = 0
  let glitch: TGlitch | null = null
  let glitchUntil = 0
  let nextGlitch = performance.now() + (GLITCH_MIN_S + Math.random() * GLITCH_SPAN_S) * 1000
  let foreign: TPoint = { x: 0, y: 0 }
  const scratch = document.createElement('canvas')
  const lowres = document.createElement('canvas')
  let lastScroll = scrollY
  let dpr = 1
  let spin = 0
  let sprite: TSprite | null = null
  let closeK = 0
  let shutK = 0
  let aim = 0
  let peek = 0
  let touching = false

  for (const w of watchers) {
    w.lx = mx
    w.ly = my
  }

  const resize = new ResizeObserver(size)
  resize.observe(document.documentElement)
  dark.addEventListener('change', readCol)
  addEventListener('pointermove', onPointer)
  addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('touchmove', onTouchMove, { passive: false })
  addEventListener('pointerdown', onPointerDown)
  addEventListener('pointerup', onPointerUp)
  addEventListener('pointercancel', onPointerUp)
  document.addEventListener('pointerover', onOver)
  document.addEventListener('pointerout', onOut)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  document.addEventListener('visibilitychange', onVisibility)
  if (coarse && !needsTiltPermission()) {
    addEventListener('deviceorientation', onTilt)
    addEventListener('devicemotion', onMotion)
  }
  size()
  void document.fonts.ready.then(scanText)
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    resize.disconnect()
    dark.removeEventListener('change', readCol)
    removeEventListener('pointermove', onPointer)
    removeEventListener('scroll', onScroll)
    document.removeEventListener('touchmove', onTouchMove)
    removeEventListener('devicemotion', onMotion)
    removeEventListener('pointerdown', onPointerDown)
    removeEventListener('pointerup', onPointerUp)
    removeEventListener('pointercancel', onPointerUp)
    document.removeEventListener('pointerover', onOver)
    document.removeEventListener('pointerout', onOut)
    document.removeEventListener('focusin', onFocusIn)
    document.removeEventListener('focusout', onFocusOut)
    document.removeEventListener('visibilitychange', onVisibility)
    removeEventListener('deviceorientation', onTilt)
  }

  function createGaze(next: number) {
    return {
      blink: 0,
      next,
      lx: 0,
      ly: 0,
      glance: { x: 0, y: 0 },
      glanceUntil: 0,
      nextGlance: 1 + Math.random() * 3,
      lid: reduce ? 1 : 0,
      delay: reduce ? 0 : Math.random() * WAKE_SPREAD_S,
      flinch: 0,
      sx: 0,
      sy: 0,
      r: 0,
      pupil: 0.5,
      mox: 0,
      moy: 0,
      nextMicro: Math.random(),
      veil: 0,
    }
  }

  function nightCap() {
    const h = new Date().getHours()
    return h >= NIGHT_FROM_H || h < NIGHT_TO_H ? NIGHT_LID : 1
  }

  function readCol() {
    const cs = getComputedStyle(document.body)
    col.bg = cs.backgroundColor
    col.ink = cs.color
    col.acc = cs.getPropertyValue('--acc').trim()
    const root = getComputedStyle(document.documentElement)
    col.voice = root.getPropertyValue('--font-seraph').trim()
    col.mono = root.getPropertyValue('--font-mono').trim()
    void document.fonts.load(`${VOICE_MIN_PX}px ${col.voice}`)
    sprite = wingSprite(S, dpr, col.ink, col.bg)
  }

  function size() {
    if (!g) return

    dpr = Math.min(devicePixelRatio || 1, MAX_DPR)
    W = innerWidth
    H = innerHeight
    cv.width = W * dpr
    cv.height = H * dpr
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    S =
      W < MOBILE_WIDTH
        ? (W / 2 - MOBILE_GUTTER_PX) / MOBILE_REACH
        : Math.max(130, Math.min(Math.min(W, H) * 0.27, 260))
    readCol()
    scanText()
  }

  function scanText() {
    const found: TBox[] = []
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const parent = n.parentElement
      if (!n.textContent?.trim() || !parent || SKIP_TEXT.has(parent.tagName)) continue
      if (parent.closest('button')) continue

      range.selectNodeContents(n)
      for (const r of range.getClientRects()) {
        if (r.width > 0 && r.height > 0)
          found.push({ l: r.left, t: r.top, r: r.right, b: r.bottom })
      }
    }
    boxes = found
    textBottom = Math.max(0, ...found.map((b) => b.b)) + scrollY
  }

  function nearestText(x: number, y: number) {
    let best = { d: Infinity, x, y }
    for (const b of boxes) {
      const px = Math.max(b.l, Math.min(b.r, x))
      const py = Math.max(b.t, Math.min(b.b, y))
      const d = Math.hypot(x - px, y - py)
      if (d < best.d) best = { d, x: px, y: py }
    }
    return best
  }

  function underText(x: number, y: number) {
    return boxes.some((b) => x >= b.l && x <= b.r && y >= b.t && y <= b.b)
  }

  function moveTo(x: number, y: number) {
    mx = x
    my = y
    lastMove = performance.now()
  }

  function onScroll() {
    scrolled += Math.abs(scrollY - lastScroll)
    lastScroll = scrollY
    scanText()
  }

  function onPointer(e: PointerEvent) {
    moveTo(e.clientX, e.clientY)
    if (dragA === null) return

    const a = Math.atan2(my - oy, mx - ox)
    const d = Math.atan2(Math.sin(a - dragA), Math.cos(a - dragA))
    const span = Math.max(1, e.timeStamp - dragT) / 1000
    spin += d
    spinV = Math.max(-SPIN_MAX, Math.min(SPIN_MAX, d / span))
    dragA = a
    dragT = e.timeStamp
  }

  function onTouchMove(e: TouchEvent) {
    if (dragA !== null) e.preventDefault()
  }

  function buzz() {
    if (coarse && 'vibrate' in navigator) navigator.vibrate(BUZZ_MS)
  }

  function onPointerDown(e: PointerEvent) {
    moveTo(e.clientX, e.clientY)
    const d = Math.hypot(mx - ox, my - oy) / S
    if (d > DRAG_MIN && d < DRAG_MAX) {
      dragA = Math.atan2(my - oy, mx - ox)
      dragT = e.timeStamp
      spinV = 0
    }
    touching = e.pointerType !== 'mouse'
    if (coarse && !tiltAsked && needsTiltPermission()) askTilt()

    const hit = watchers.find((w) => Math.hypot(w.sx - mx, w.sy - my) < w.r + HIT_SLOP_PX)
    if (hit || d < DRAG_MIN) poke(e.timeStamp)
    if (!hit || reduce || performance.now() - wrathAt < WRATH_S * 1000) return

    hit.flinch = FLINCH_S
    attention = { x: hit.sx, y: hit.sy }
    attentionUntil = performance.now() + ATTENTION_S * 1000
  }

  function poke(at: number) {
    pokes = [...pokes.filter((p) => at - p < WRATH_WINDOW_MS), at]
    if (pokes.length < WRATH_POKES) return

    wrathAt = performance.now()
    attention = null
    for (const w of watchers) w.flinch = 0
    pokes = []
  }

  function onPointerUp(e: PointerEvent) {
    touching = false
    if (dragA === null) return

    if (e.timeStamp - dragT > DRAG_HOLD_MS) spinV = 0
    if (Math.abs(spinV) > FLING_BUZZ) buzz()
    dragA = null
  }

  function onMotion(e: DeviceMotionEvent) {
    const a = e.accelerationIncludingGravity
    if (a?.x == null || a.y == null || a.z == null) return

    const prev = lastAcc
    lastAcc = [a.x, a.y, a.z]
    if (!prev) return

    const jolt = Math.abs(a.x - prev[0]) + Math.abs(a.y - prev[1]) + Math.abs(a.z - prev[2])
    if (jolt < SHAKE_DELTA) return

    panicUntil = performance.now() + PANIC_S * 1000
    buzz()
  }

  function onOver(e: PointerEvent) {
    if (away) wake()
    away = false
    const el = e.target instanceof Element ? e.target.closest('a, button') : null
    if (el) focusEl = el
  }

  function onOut(e: PointerEvent) {
    if (e.pointerType === 'mouse' && !e.relatedTarget) away = true
    if (focusEl && !(e.relatedTarget instanceof Node && focusEl.contains(e.relatedTarget))) {
      focusEl = null
    }
  }

  function onFocusIn(e: FocusEvent) {
    if (e.target instanceof Element && e.target.matches('a, button')) focusEl = e.target
  }

  function onFocusOut() {
    focusEl = null
  }

  function onVisibility() {
    if (document.hidden) {
      for (const w of watchers) w.lid = 0
      return
    }
    wake()
  }

  function wake() {
    wakeAt = performance.now()
    lidCap = nightCap()
    for (const w of watchers) if (w !== core) w.delay = reduce ? 0 : Math.random() * WAKE_SPREAD_S
  }

  function needsTiltPermission() {
    return (
      typeof (DeviceOrientationEvent as TOrientationPermission).requestPermission === 'function'
    )
  }

  function askTilt() {
    tiltAsked = true
    const request = (DeviceOrientationEvent as TOrientationPermission).requestPermission
    void request?.().then((state) => {
      if (state === 'granted') addEventListener('deviceorientation', onTilt)
    })
    const motion = (DeviceMotionEvent as TOrientationPermission).requestPermission
    void motion?.().then((state) => {
      if (state === 'granted') addEventListener('devicemotion', onMotion)
    })
  }

  function onTilt(e: DeviceOrientationEvent) {
    if (e.beta === null || e.gamma === null) return

    tiltBase ??= e.beta
    const clamp = (v: number) => Math.max(-1, Math.min(1, v / TILT_RANGE_DEG))
    tiltX = clamp(e.gamma)
    tiltY = clamp(e.beta - tiltBase)
    const x = W / 2 + (clamp(e.gamma) * W) / 2
    const y = H / 2 + (clamp(e.beta - tiltBase) * H) / 2
    if (Math.hypot(x - mx, y - my) > TILT_MOVE_PX) moveTo(x, y)
  }

  function focusPoint() {
    if (!focusEl) return null

    const r = focusEl.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }

  function steer(w: TGaze, now: number, dt: number, idle: number, focus: TPoint | null) {
    const others = attention && now < attentionUntil && w.flinch <= 0 ? attention : null
    w.nextGlance -= dt
    if (!reduce && idle > GLANCE_AFTER_S && !focus && w.nextGlance <= 0) {
      const a = Math.random() * TAU
      const d = 80 + Math.random() * 180
      w.glance = { x: w.sx + Math.cos(a) * d, y: w.sy + Math.sin(a) * d }
      w.glanceUntil = now + (250 + Math.random() * 850)
      w.nextGlance = 0.8 + Math.random() * 2.7
    }
    if (idle <= GLANCE_AFTER_S) w.glanceUntil = 0

    const since = (now - wrathAt) / 1000
    const text = nearestText(w.sx, w.sy)
    const edge = text.d - w.r * 0.6
    const veilTo = w.r > 0 ? 1 - smooth(edge / TEXT_SHUT_PX) : 0
    w.veil += (veilTo - w.veil) * Math.min(1, dt * VEIL_RATE)
    const noticed = w.r > 0 && edge < TEXT_NOTICE_PX
    const target =
      since < WRATH_S
        ? { x: mx, y: my }
        : noticed
          ? text
          : glitch === Glitch.Gaze
            ? foreign
            : (focus ?? others ?? (now < w.glanceUntil ? w.glance : { x: mx, y: my }))
    w.nextMicro -= dt
    if (!reduce && w.nextMicro <= 0) {
      w.mox = (Math.random() - 0.5) * 2 * MICRO_PX
      w.moy = (Math.random() - 0.5) * 2 * MICRO_PX
      w.nextMicro = 0.3 + Math.random() * 0.5
    }
    const rate = idle > GLANCE_AFTER_S ? SACCADE_RATE : PURSUIT_RATE
    w.lx += (target.x + w.mox - w.lx) * Math.min(1, dt * rate)
    w.ly += (target.y + w.moy - w.ly) * Math.min(1, dt * rate)

    const awake = !away && (now - wakeAt) / 1000 >= w.delay
    const want = awake ? (since < WRATH_S ? 1 : hidden ? 0 : lidCap) : 0
    w.lid += (want - w.lid) * Math.min(1, dt * (want > w.lid ? LID_OPEN_RATE : LID_CLOSE_RATE))
    w.flinch = Math.max(0, w.flinch - dt)
  }

  function openOf(w: TGaze, dt: number) {
    const blink = openness(w, dt)
    return w.flinch > 0 ? 0.05 : blink * w.lid * (1 - w.veil)
  }

  function eye(w: TGaze, ex: number, ey: number, re: number, alpha: number, open: number) {
    if (!g) return

    w.sx = ex
    w.sy = ey
    w.r = re * 1.7
    const wd = re * 1.7
    const h = re * 1.45
    const low = h * (LID_SAG + (1 - LID_SAG) * open)
    const outline = () => {
      g?.beginPath()
      g?.moveTo(ex - wd, ey)
      g?.quadraticCurveTo(ex, ey + low - 2 * h * open, ex + wd, ey)
      g?.quadraticCurveTo(ex, ey + low, ex - wd, ey)
      g?.closePath()
    }
    g.save()
    alpha *= 1 - w.veil * VEIL_FADE
    g.globalAlpha = alpha
    outline()
    g.fillStyle = col.bg
    g.fill()
    if (open > 0.15) {
      g.save()
      g.clip()
      const dx = w.lx - ex
      const dy = w.ly - ey
      const d = Math.hypot(dx, dy) || 1
      const o = Math.min(1, d / 180) * re * 0.6
      const ix = ex + (dx / d) * o
      const iy = ey + (dy / d) * o * 0.7
      g.beginPath()
      g.arc(ix, iy, re * 0.78, 0, TAU)
      g.fillStyle = col.acc
      g.globalAlpha = alpha * 0.85
      g.fill()
      g.globalAlpha = alpha
      g.strokeStyle = col.ink
      g.stroke()
      g.beginPath()
      g.arc(ix, iy, re * 0.78 * w.pupil, 0, TAU)
      g.fillStyle = col.bg
      g.fill()
      g.restore()
    }
    outline()
    g.globalAlpha = alpha
    g.strokeStyle = col.ink
    g.lineWidth = 1
    g.stroke()
    g.restore()
  }

  function wings(cx: number, cy: number, t: number) {
    if (!g || !sprite) return

    const b = reduce ? 1 : 1 + Math.sin(t * WING_BREATH_RATE) * WING_BREATH
    const pivot = S * PIVOT
    for (let k = 0; k < WINGS; k++) {
      const phi = spin + (k / WINGS) * TAU
      const d = Math.atan2(Math.sin(phi - aim), Math.cos(phi - aim))
      const f = closeK * (1 - peek * Math.exp(-((d / GAP_WIDTH) ** 2)))
      g.save()
      g.translate(cx, cy)
      g.rotate(phi)
      g.scale(b, b)
      g.translate(pivot * (1 - SHUTTER * Math.max(0, f * 2 - 1)), 0)
      g.rotate(Math.min(1, f * 2) * FOLD)
      g.translate(-pivot, 0)
      g.drawImage(sprite.c, sprite.x, sprite.y, sprite.w, sprite.h)
      g.restore()
    }
  }

  function halo(cx: number, cy: number, dt: number, light: TPoint | null) {
    if (!g) return

    const D = Math.hypot(W, H)
    const glow = (x: number, y: number) =>
      light ? Math.max(0, 1 - Math.hypot(x - light.x, y - light.y) / REVEAL_PX) ** 2 : 0
    for (const o of orbits) {
      if (!reduce) o.ph += dt * o.sp * (1 + fury * WRATH_SPIN)
      const a = o.a * D
      const b = o.b * D
      const ca = Math.cos(o.tilt + o.ph * ORBIT_TWIST)
      const sa = Math.sin(o.tilt + o.ph * ORBIT_TWIST)
      const at = (u: number) => {
        const x = Math.cos(u) * a
        const y = Math.sin(u) * b
        return { x: cx + x * ca - y * sa, y: cy + x * sa + y * ca }
      }
      const n = Math.ceil((TAU * Math.hypot(a, b)) / Math.SQRT2 / ORBIT_DOT_PX)
      g.fillStyle = col.ink
      for (let k = 0; k < n; k++) {
        const p = at((k / n) * TAU)
        if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) continue
        g.globalAlpha =
          (ORBIT_BASE + Math.max(glow(p.x, p.y), glare * ORBIT_STARE) * ORBIT_GLOW) *
          (underText(p.x, p.y) ? DOT_VEIL : 1)
        g.fillRect(p.x - 0.75, p.y - 0.75, 1.5, 1.5)
      }
      o.eyes.forEach((e, k) => {
        const p = at((k / o.n) * TAU + o.ph)
        const r = glow(p.x, p.y)
        const seen = Math.max(Math.min(1, r * 3), glare * ORBIT_STARE)
        if (seen < 0.02) {
          e.r = 0
          return
        }
        eye(e, p.x, p.y, S * ORBIT_EYE, seen, openOf(e, dt) * Math.max(smooth(r * 3), glare))
      })
    }
    g.globalAlpha = 1
  }

  function gauge(cx: number, cy: number, turn: number, bearing: number, ag: number) {
    if (!g) return

    const R = S * 1.32
    g.lineWidth = 1
    for (let i = 0; i < GAUGE_TICKS; i++) {
      const a = (i / GAUGE_TICKS) * TAU + turn
      const major = i % GAUGE_MAJOR_EVERY === 0
      const l = major ? 9 : 4
      g.strokeStyle = major && glare > 0.5 ? col.acc : col.ink
      g.globalAlpha = major ? 0.35 + glare * 0.5 : 0.15
      g.beginPath()
      g.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R)
      g.lineTo(cx + Math.cos(a) * (R + l), cy + Math.sin(a) * (R + l))
      g.stroke()
    }
    g.font = `${AZ_LABEL_PX}px ${col.mono}`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = col.ink
    g.globalAlpha = 0.3
    for (let i = 0; i < GAUGE_TICKS; i += GAUGE_MAJOR_EVERY) {
      const a = (i / GAUGE_TICKS) * TAU + turn
      const r = R - AZ_INSET_PX
      g.fillText(
        String(degrees(i / GAUGE_TICKS)).padStart(3, '0'),
        cx + Math.cos(a) * r,
        cy + Math.sin(a) * r,
      )
    }
    g.globalAlpha = 0.9
    g.strokeStyle = col.acc
    g.beginPath()
    g.arc(cx, cy, R + 14, bearing - 0.06, bearing + 0.06)
    g.stroke()
    g.save()
    g.setLineDash([2, 4])
    g.strokeStyle = glare > 0.5 ? col.acc : col.ink
    g.globalAlpha = 0.25 + ag * 0.4
    g.beginPath()
    g.moveTo(cx + Math.cos(bearing) * (R + 18), cy + Math.sin(bearing) * (R + 18))
    g.lineTo(
      cx + Math.cos(bearing) * (R + 18 + S * STUB),
      cy + Math.sin(bearing) * (R + 18 + S * STUB),
    )
    g.stroke()
    g.restore()
    g.globalAlpha = 1
  }

  function caption(text: string, color: string, alpha: number, cx: number, cy: number, t: number) {
    if (!g || alpha <= 0.01) return

    const size = Math.round(Math.max(VOICE_MIN_PX, S * VOICE_SCALE))
    const track = size * VOICE_TRACKING
    const loud = glitch === Glitch.Block || glitch === Glitch.Split
    const gain = loud ? LOUD : 1
    const k = Math.floor(t * FLICKER_HZ)
    const y = Math.min(cy + S * 1.32 + Math.max(28, S * 0.2), H - CAPTION_MARGIN_PX - JITTER_PX)
    g.save()
    g.font = `${size}px ${col.voice}`
    g.textAlign = 'left'
    const widths = [...text].map((c) => g?.measureText(c).width ?? 0)
    const total = widths.reduce((a, w) => a + w + track, -track)
    const edge = CAPTION_MARGIN_PX + total / 2
    const mid = Math.max(edge, Math.min(W - edge, cx))
    const glyphs = [...text].flatMap((c, i) => {
      if (c === ' ' || hash(i, k, 3) < DROP_P * gain) return []

      const x = mid - total / 2 + widths.slice(0, i).reduce((a, w) => a + w + track, 0)
      const shake = hash(i, k, 2) < JITTER_P * gain
      return [
        {
          c: hash(i, k, 1) < SWAP_P * gain ? (LOOKALIKES[c] ?? c) : c,
          x: x + (shake ? (hash(i, k, 4) - 0.5) * 2 * JITTER_PX : 0),
          y: y + (shake ? (hash(i, k, 5) - 0.5) * 2 * JITTER_PX : 0),
          w: widths[i],
        },
      ]
    })
    const draw = (ox: number, fill: string) => {
      for (const p of glyphs) {
        if (p.c === MULTIOCULAR) multiocular(p.x + ox, p.y, p.w, size, fill)
        else {
          g?.fillText(p.c, p.x + ox, p.y)
        }
      }
    }
    if (loud) {
      g.globalAlpha = alpha * FRINGE_ALPHA
      g.fillStyle = col.acc
      draw(FRINGE_PX * (hash(0, k, 6) < 0.5 ? -1 : 1), col.acc)
    }
    g.globalAlpha = alpha
    g.fillStyle = color
    if (loud) {
      const cut = y - size * 0.35
      const shift = (hash(1, k, 7) - 0.5) * 2 * SLICE_PX
      g.save()
      g.beginPath()
      g.rect(0, 0, W, cut)
      g.clip()
      draw(shift, color)
      g.restore()
      g.save()
      g.beginPath()
      g.rect(0, cut, W, H - cut)
      g.clip()
      draw(-shift, color)
      g.restore()
    } else {
      draw(0, color)
    }
    g.restore()
  }

  function multiocular(x: number, y: number, w: number, size: number, fill: string) {
    if (!g) return

    const rx = w * 0.42
    const ry = size * 0.36
    const mx0 = x + w / 2
    const my0 = y - ry
    g.save()
    g.strokeStyle = fill
    g.lineWidth = Math.max(1, size * 0.05)
    g.beginPath()
    g.ellipse(mx0, my0, rx, ry, 0, 0, TAU)
    g.stroke()
    const dot = Math.max(0.8, size * 0.035)
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * TAU
      g.beginPath()
      g.arc(mx0 + Math.cos(a) * rx * 0.55, my0 + Math.sin(a) * ry * 0.55, dot, 0, TAU)
      g.fill()
    }
    g.beginPath()
    g.arc(mx0, my0, dot * 1.3, 0, TAU)
    g.fill()
    g.restore()
  }

  function region(cx: number, cy: number) {
    const R = S * GLITCH_REACH + GLITCH_PAD_PX
    const x = Math.max(0, Math.floor((cx - R) * dpr))
    const y = Math.max(0, Math.floor((cy - R) * dpr))
    const w = Math.min(cv.width, Math.ceil((cx + R) * dpr)) - x
    const h = Math.min(cv.height, Math.ceil((cy + R) * dpr)) - y
    return { x, y, w, h } satisfies TRegion
  }

  function grab(into: HTMLCanvasElement, r: TRegion) {
    into.width = r.w
    into.height = r.h
    const c = into.getContext('2d')
    c?.drawImage(cv, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h)
    return c
  }

  function interfere(cx: number, cy: number) {
    if (!g || !glitch || glitch === Glitch.Gaze) return

    g.save()
    g.setTransform(1, 0, 0, 1, 0, 0)
    if (glitch === Glitch.Block) {
      blocks(region(cx, cy))
    } else {
      const r = region(cx, cy)
      const c = grab(scratch, r)
      if (c) {
        c.globalCompositeOperation = dark.matches ? 'multiply' : 'screen'
        c.fillStyle = col.acc
        c.fillRect(0, 0, r.w, r.h)
        for (let i = 0; i < SPLIT_CONTRAST; i++) c.drawImage(scratch, 0, 0)
        c.globalCompositeOperation = 'destination-in'
        c.drawImage(cv, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h)
      }
      const side = Math.random() < 0.5 ? -1 : 1
      g.globalCompositeOperation = dark.matches ? 'lighter' : 'multiply'
      g.globalAlpha = SPLIT_ALPHA
      g.drawImage(scratch, r.x + side * SPLIT_PX * dpr, r.y)
    }
    g.restore()
  }

  function blocks(r: TRegion) {
    if (!g) return

    grab(scratch, r)
    lowres.width = Math.ceil(r.w / BLOCK_PIXEL)
    lowres.height = Math.ceil(r.h / BLOCK_PIXEL)
    lowres.getContext('2d')?.drawImage(scratch, 0, 0, lowres.width, lowres.height)
    g.imageSmoothingEnabled = false
    const b = Math.round(BLOCK_PX * dpr)
    const cols = Math.ceil(r.w / b)
    const flats = [col.acc, col.ink, col.bg]
    for (let i = 0; i < BLOCK_SLICES; i++) {
      const a = Math.random() * TAU
      const d = Math.sqrt(Math.random()) * S * BLOCK_SPREAD * dpr
      const row = Math.floor((r.h / 2 + Math.sin(a) * d) / b)
      const start = Math.floor((r.w / 2 + Math.cos(a) * d) / b)
      const run = 2 + Math.floor(Math.random() * BLOCK_RUN)
      const kind = Math.random()
      const ox = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * BLOCK_SHIFT)) * b
      const oy = Math.floor(Math.random() * 3 - 1) * b
      const flat = flats[Math.floor(Math.random() * flats.length)]
      for (let k = start; k < Math.min(cols, start + run); k++) {
        const bx = k * b
        const by = row * b
        const dx = r.x + bx
        const dy = r.y + by
        if (kind < BLOCK_PIXELATE) {
          const p = b / BLOCK_PIXEL
          g.clearRect(dx, dy, b, b)
          g.drawImage(lowres, bx / BLOCK_PIXEL, by / BLOCK_PIXEL, p, p, dx, dy, b, b)
        } else if (kind < BLOCK_DISPLACE) {
          g.clearRect(dx, dy, b, b)
          g.drawImage(scratch, bx + ox, by + oy, b, b, dx, dy, b, b)
        } else {
          g.globalAlpha = BLOCK_ALPHA
          g.fillStyle = flat
          g.fillRect(dx, dy, b, b)
          g.globalAlpha = 1
        }
      }
    }
  }

  function status(calm: boolean, ag: number, focused: boolean) {
    if (away || core.lid < 0.1) return Status.Asleep
    if (glare > 0.5) return Status.Staring
    if (closeK > HIDING_AT) return Status.Hiding
    if (focused) return Status.Curious
    if (calm) return Status.Calm
    return ag > AGITATED_AT ? Status.Agitated : Status.Watching
  }

  function frame(now: number) {
    if (!g) return

    const dt = Math.min(MAX_FRAME_S, (now - last) / 1000)
    last = now
    const v = (Math.hypot(mx - lmx, my - lmy) + scrolled * SCROLL_GAIN) / Math.max(dt, 0.001)
    scrolled = 0
    lmx = mx
    lmy = my
    sv += (Math.min(v / MAX_SPEED_PX_S, 1) - sv) * Math.min(1, dt * 4)
    if (now < panicUntil) sv = 1
    parX += (tiltX - parX) * Math.min(1, dt * PARALLAX_RATE)
    parY += (tiltY - parY) * Math.min(1, dt * PARALLAX_RATE)
    const idle = (now - lastMove) / 1000
    const calm = idle > CALM_AFTER_S
    const ag = sv
    const focus = focusPoint()
    const focused = focus !== null

    const since = (now - wrathAt) / 1000
    fury = since < WRATH_S && !reduce ? (1 - since / WRATH_S) ** 2 : 0
    const pace = (reduce ? REDUCED_PACE : 1) * (1 + ag * 5) * (1 - stareK) * (1 + fury * WRATH_SPIN)
    T += dt * pace
    const t = now / 1000
    if (glitch && now > glitchUntil) {
      glitch = null
    }
    if (!glitch && now > nextGlitch) {
      glitch = reduce ? Glitch.Gaze : GLITCH_POOL[Math.floor(Math.random() * GLITCH_POOL.length)]
      glitchUntil = now + GLITCH_S[glitch] * 1000
      nextGlitch = glitchUntil + (GLITCH_MIN_S + Math.random() * GLITCH_SPAN_S) * 1000
      const a = Math.random() * TAU
      foreign = { x: W / 2 + Math.cos(a) * W * GAZE_FAR, y: H / 2 + Math.sin(a) * H * GAZE_FAR }
    }
    g.clearRect(0, 0, W, H)

    const mobile = W < MOBILE_WIDTH
    let cx = mobile ? W / 2 : W - S * 1.55
    let cy = mobile
      ? Math.max(H - S * MOBILE_LIFT, textBottom + MOBILE_GAP_PX + S * MOBILE_CLEAR)
      : H - S * 1.55
    if (!reduce) {
      cx += Math.cos(t * 0.5) * 5
      cy += Math.sin(t * 0.8) * 8
    }
    cx += Math.max(-FOLLOW_LIMIT_PX, Math.min(FOLLOW_LIMIT_PX, (mx - cx) * 0.02))
    cy += Math.max(-FOLLOW_LIMIT_PX, Math.min(FOLLOW_LIMIT_PX, (my - cy) * 0.02))

    ox = cx
    oy = cy
    const near = Math.hypot(mx - cx, my - cy) / S
    const present = !away && (!coarse || touching) && dragA === null
    stareTime = present && near < STARE_RADIUS ? stareTime + dt : 0
    const wrath = since < WRATH_S
    stareK += ((stareTime > STARE_S ? 1 : 0) - stareK) * Math.min(1, dt * STARE_RATE)
    wrathK += ((wrath ? 1 : 0) - wrathK) * Math.min(1, dt * STARE_RATE * (wrath ? 3 : WRATH_FADE))
    glare = Math.max(stareK, wrathK)
    const closeTo = wrath
      ? 0
      : hidden
        ? 1
        : present
          ? 1 - smooth((near - CLOSE_NEAR) / (CLOSE_FAR - CLOSE_NEAR))
          : 0
    const settling = since < WRATH_S + SETTLE_S
    const closeRate = closeTo > closeK && !settling ? CLOSE_RATE : OPEN_RATE
    closeK += (closeTo - closeK) * Math.min(1, dt * closeRate)
    const shutTo = smooth(closeK * (closeTo > closeK ? SHUT_EARLY : OPEN_EARLY))
    shutK += (shutTo - shutK) * Math.min(1, dt * SHUT_RATE)
    if (closeK > SNAP_AT && !snapped) buzz()
    snapped = closeK > SNAP_AT || (snapped && closeK > 0.5)
    const turn = Math.atan2(my - cy, mx - cx) - aim
    aim += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * AIM_RATE)
    peek = PEEK * smooth((near - CLOSE_NEAR) / PEEK_RANGE)

    for (const w of watchers) steer(w, now, dt, idle, focus)
    const look = { x: core.lx, y: core.ly }

    if (!reduce) {
      spin += dt * WING_TURN * (1 + ag * WING_SPIN_AG) * (1 - stareK) * (1 - closeK * CLOSED_SPIN)
    }
    if (dragA === null) {
      spin += spinV * dt
      spinV *= Math.exp(-dt * SPIN_FRICTION)
    }
    const px = parX * PARALLAX_PX
    const py = parY * PARALLAX_PX
    const basePupil = calm ? 0.6 : 0.45 - ag * 0.32
    const pupil =
      glare > 0
        ? basePupil + (PUPIL_STARE - basePupil) * glare
        : focused
          ? PUPIL_CURIOUS
          : basePupil
    for (const w of watchers) w.pupil += (pupil - w.pupil) * Math.min(1, dt * PUPIL_RATE)

    const wander = {
      x: W * (0.5 + 0.45 * Math.sin(t * WANDER_X)),
      y: H * (0.5 + 0.45 * Math.sin(t * WANDER_Y + 1)),
    }
    halo(
      cx - px * PARALLAX_ORBIT,
      cy - py * PARALLAX_ORBIT,
      dt,
      present ? { x: mx, y: my } : coarse && !reduce ? wander : null,
    )
    const gx = cx - px * PARALLAX_GAUGE
    const gy = cy - py * PARALLAX_GAUGE
    const dial = t * GAUGE_DRIFT
    const bearing = Math.atan2(look.y - gy, look.x - gx)
    gauge(gx, gy, dial, bearing, ag)
    const items: TItem[] = []
    for (const R of rings) {
      R.ph += dt * R.sp * pace
      R.ax = R.tx + T * R.wx
      R.ay = R.ty + T * R.wy
      for (let k = 0; k < RING_SEGMENTS; k++) {
        const a = (k / RING_SEGMENTS) * TAU
        items.push({
          kind: 'dot',
          p: rot(Math.cos(a) * R.r, Math.sin(a) * R.r, 0, R.ax, R.ay, R.ph),
        })
      }
    }
    for (const e of eyes) {
      const R = e.ring
      items.push({
        kind: 'eye',
        eye: e,
        p: rot(Math.cos(e.a) * R.r, Math.sin(e.a) * R.r, 0, R.ax, R.ay, R.ph),
      })
    }
    items.push({ kind: 'core', p: [0, 0, 0] })
    items.sort((a, b) => b.p[2] - a.p[2])

    for (const it of items) {
      const [ix, iy, iz] = it.p
      const sc = 3.2 / (3.2 + iz)
      const sx = cx + ix * S * sc - px * iz
      const sy = cy + iy * S * sc - py * iz
      const front = (1 - iz) / 2
      if (it.kind === 'dot') {
        g.fillStyle = col.ink
        g.globalAlpha = (0.15 + 0.6 * front) * (underText(sx, sy) ? DOT_VEIL : 1)
        g.fillRect(sx - 0.75, sy - 0.75, 1.5, 1.5)
      } else if (it.kind === 'eye') {
        const e = it.eye
        eye(e, sx, sy, Math.max(EYE_MIN_PX, S * 0.05) * sc, 0.3 + 0.7 * front, openOf(e, dt))
      } else {
        eye(core, sx, sy, S * 0.15, 1, openOf(core, dt) * (1 - shutK))
        wings(cx, cy, t)
      }
    }
    g.globalAlpha = 1
    interfere(cx, cy)

    const soothe = now > panicUntil && now < panicUntil + SOOTHE_S * 1000
    msg += (((calm || soothe) && glare < 0.01 && !hidden ? 1 : 0) - msg) * Math.min(1, dt * 1.5)
    caption(CALM_MESSAGE, col.ink, msg, cx, cy, t)
    caption(STARE_MESSAGE, col.acc, glare * (1 - closeK), cx, cy, t)

    const noise = glitch !== null && glitch !== Glitch.Gaze
    const open = [core, ...eyes].filter((w) => w.flinch <= 0 && w.lid * (1 - w.veil) > OPEN_AT)
    onTick({
      status: status(calm, ag, focused),
      eyes: open.length,
      total: eyes.length + 1,
      az: degrees((bearing - dial) / TAU),
      v: ag,
      noise,
    })
    raf = requestAnimationFrame(frame)
  }
}
