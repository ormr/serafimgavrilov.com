export const Status = {
  Calm: 'calm',
  Watching: 'watching',
  Agitated: 'agitated',
} as const

export type TStatus = (typeof Status)[keyof typeof Status]

export type TReading = {
  status: TStatus
  x: number
  y: number
  v: number
}

type TVec3 = [number, number, number]

type TRing = {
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

type TBlinker = {
  blink: number
  next: number
}

type TEye = TBlinker & {
  ring: TRing
  a: number
}

type TItem =
  { kind: 'dot'; p: TVec3 } | { kind: 'eye'; p: TVec3; eye: TEye } | { kind: 'core'; p: TVec3 }

const TAU = Math.PI * 2
const MAX_DPR = 2
const MOBILE_WIDTH = 600
const MAX_FRAME_S = 0.05
const BLINK_S = 0.18
const CALM_AFTER_S = 3.5
const AGITATED_AT = 0.35
const MAX_SPEED_PX_S = 2500
const REDUCED_PACE = 0.2
const RING_SEGMENTS = 90
const GAUGE_TICKS = 120
const GAUGE_MAJOR_EVERY = 10
const FOLLOW_LIMIT_PX = 20
const CALM_MESSAGE = 'BE NOT AFRAID'

function rot(x: number, y: number, z: number, ax: number, ay: number, az: number): TVec3 {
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

function openness(e: TBlinker, dt: number) {
  e.next -= dt
  if (e.next <= 0 && e.blink <= 0) {
    e.blink = BLINK_S
    e.next = 2 + Math.random() * 7
  }
  if (e.blink <= 0) return 1

  e.blink -= dt
  return Math.abs(1 - 2 * (1 - e.blink / BLINK_S))
}

function createRings() {
  return [
    { r: 1.0, tx: 1.2, ty: 0.3, wx: 0.11, wy: 0.07, sp: 0.35, n: 8, ph: 0, ax: 0, ay: 0 },
    { r: 0.8, tx: 0.2, ty: 1.1, wx: -0.08, wy: 0.13, sp: -0.5, n: 6, ph: 1, ax: 0, ay: 0 },
    { r: 0.62, tx: 0.9, ty: -0.6, wx: 0.15, wy: -0.05, sp: 0.7, n: 4, ph: 2, ax: 0, ay: 0 },
  ]
}

export function seraph(cv: HTMLCanvasElement, onTick: (reading: TReading) => void) {
  const g = cv.getContext('2d')
  if (!g) return

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const dark = matchMedia('(prefers-color-scheme: dark)')
  const col = { bg: '', ink: '', acc: '', font: '' }
  const rings = createRings()
  const eyes: TEye[] = rings.flatMap((ring) =>
    Array.from({ length: ring.n }, (_, k) => ({
      ring,
      a: (k / ring.n) * TAU,
      blink: 0,
      next: Math.random() * 6,
    })),
  )
  const core: TBlinker = { blink: 0, next: 3 }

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

  const resize = new ResizeObserver(size)
  resize.observe(document.documentElement)
  dark.addEventListener('change', readCol)
  addEventListener('pointermove', onPointer)
  addEventListener('pointerdown', onPointer)
  size()
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    resize.disconnect()
    dark.removeEventListener('change', readCol)
    removeEventListener('pointermove', onPointer)
    removeEventListener('pointerdown', onPointer)
  }

  function readCol() {
    const cs = getComputedStyle(document.body)
    col.bg = cs.backgroundColor
    col.ink = cs.color
    col.acc = cs.getPropertyValue('--acc').trim()
    col.font = cs.fontFamily
  }

  function size() {
    if (!g) return

    const dpr = Math.min(devicePixelRatio || 1, MAX_DPR)
    W = innerWidth
    H = innerHeight
    cv.width = W * dpr
    cv.height = H * dpr
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    S = W < MOBILE_WIDTH ? 95 : Math.max(130, Math.min(Math.min(W, H) * 0.27, 260))
    readCol()
  }

  function onPointer(e: PointerEvent) {
    mx = e.clientX
    my = e.clientY
    lastMove = performance.now()
  }

  function eye(ex: number, ey: number, re: number, alpha: number, open: number, pupil: number) {
    if (!g) return

    const w = re * 1.7
    const h = re * 1.45 * Math.max(0.04, open)
    g.save()
    g.globalAlpha = alpha
    g.beginPath()
    g.moveTo(ex - w, ey)
    g.quadraticCurveTo(ex, ey - h, ex + w, ey)
    g.quadraticCurveTo(ex, ey + h, ex - w, ey)
    g.closePath()
    g.fillStyle = col.bg
    g.fill()
    g.strokeStyle = col.ink
    g.lineWidth = 1
    g.stroke()
    if (open > 0.15) {
      g.clip()
      const dx = mx - ex
      const dy = my - ey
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
      g.arc(ix, iy, re * 0.78 * pupil, 0, TAU)
      g.fillStyle = col.bg
      g.fill()
    }
    g.restore()
  }

  function wings(cx: number, cy: number, t: number, ag: number) {
    if (!g) return

    const base = [-1.0, -0.12, 0.7]
    const len = [1.35, 1.6, 1.2]
    g.strokeStyle = col.ink
    g.lineWidth = 1
    for (const s of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const flap = reduce ? 0 : Math.sin(t * (1.4 + ag * 3) + k * 0.9) * (0.07 + ag * 0.12)
        const rx = cx + s * S * 0.12
        const ry = cy + (k - 1) * S * 0.12
        for (let j = 0; j < 8; j++) {
          const spread = Math.abs(j - 3.5)
          const a = base[k] + flap + (j - 3.5) * 0.075 * (k === 1 ? 1 : 1.2)
          const L = S * len[k] * (1 - spread * 0.055)
          const dx = Math.cos(a) * s
          const dy = Math.sin(a)
          g.globalAlpha = 0.18 + 0.1 * (1 - spread / 3.5)
          g.beginPath()
          g.moveTo(rx, ry)
          g.quadraticCurveTo(
            rx + dx * L * 0.5 - dy * s * L * 0.08,
            ry + dy * L * 0.5 + dx * s * L * 0.08,
            rx + dx * L,
            ry + dy * L,
          )
          g.stroke()
        }
      }
    }
    g.globalAlpha = 1
  }

  function gauge(cx: number, cy: number, t: number) {
    if (!g) return

    const R = S * 1.32
    g.strokeStyle = col.ink
    g.lineWidth = 1
    for (let i = 0; i < GAUGE_TICKS; i++) {
      const a = (i / GAUGE_TICKS) * TAU + t * 0.02
      const major = i % GAUGE_MAJOR_EVERY === 0
      const l = major ? 9 : 4
      g.globalAlpha = major ? 0.35 : 0.15
      g.beginPath()
      g.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R)
      g.lineTo(cx + Math.cos(a) * (R + l), cy + Math.sin(a) * (R + l))
      g.stroke()
    }
    const b = Math.atan2(my - cy, mx - cx)
    g.globalAlpha = 0.9
    g.strokeStyle = col.acc
    g.beginPath()
    g.arc(cx, cy, R + 14, b - 0.06, b + 0.06)
    g.stroke()
    g.globalAlpha = 1
  }

  function frame(now: number) {
    if (!g) return

    const dt = Math.min(MAX_FRAME_S, (now - last) / 1000)
    last = now
    const v = Math.hypot(mx - lmx, my - lmy) / Math.max(dt, 0.001)
    lmx = mx
    lmy = my
    sv += (Math.min(v / MAX_SPEED_PX_S, 1) - sv) * Math.min(1, dt * 4)
    const calm = (now - lastMove) / 1000 > CALM_AFTER_S
    const ag = sv
    const pace = (reduce ? REDUCED_PACE : 1) * (1 + ag * 5)
    T += dt * pace
    const t = now / 1000
    g.clearRect(0, 0, W, H)

    let cx = W - S * 1.55
    let cy = H - S * 1.55
    if (!reduce) {
      cx += Math.cos(t * 0.5) * 5
      cy += Math.sin(t * 0.8) * 8
    }
    cx += Math.max(-FOLLOW_LIMIT_PX, Math.min(FOLLOW_LIMIT_PX, (mx - cx) * 0.02))
    cy += Math.max(-FOLLOW_LIMIT_PX, Math.min(FOLLOW_LIMIT_PX, (my - cy) * 0.02))

    gauge(cx, cy, t)
    g.save()
    g.setLineDash([2, 6])
    g.strokeStyle = col.ink
    g.globalAlpha = 0.18 + ag * 0.4
    g.beginPath()
    g.moveTo(cx, cy)
    g.lineTo(mx, my)
    g.stroke()
    g.restore()
    wings(cx, cy, t, ag)

    const pupil = calm ? 0.6 : 0.45 - ag * 0.32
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
      const [px, py, pz] = it.p
      const sc = 3.2 / (3.2 + pz)
      const sx = cx + px * S * sc
      const sy = cy + py * S * sc
      const front = (1 - pz) / 2
      if (it.kind === 'dot') {
        g.fillStyle = col.ink
        g.globalAlpha = 0.15 + 0.6 * front
        g.fillRect(sx - 0.75, sy - 0.75, 1.5, 1.5)
      } else if (it.kind === 'eye') {
        eye(sx, sy, S * 0.05 * sc, 0.3 + 0.7 * front, openness(it.eye, dt), pupil)
      } else {
        eye(sx, sy, S * 0.15, 1, openness(core, dt), pupil)
      }
    }
    g.globalAlpha = 1

    msg += ((calm ? 1 : 0) - msg) * Math.min(1, dt * 1.5)
    if (msg > 0.01) {
      g.globalAlpha = msg
      g.fillStyle = col.ink
      g.font = `600 ${Math.round(Math.max(14, S * 0.1))}px ${col.font}`
      g.textAlign = 'center'
      g.fillText(CALM_MESSAGE, cx, cy + S * 1.32 + Math.max(28, S * 0.2))
      g.globalAlpha = 1
    }

    onTick({
      status: calm ? Status.Calm : ag > AGITATED_AT ? Status.Agitated : Status.Watching,
      x: mx / W,
      y: my / H,
      v: ag,
    })
    raf = requestAnimationFrame(frame)
  }
}
