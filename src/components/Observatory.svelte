<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { TChoir } from '../lib/choir'
  import type { TReading, TStatus } from '../lib/seraph'

  import { createChoir } from '../lib/choir'
  import { Status } from '../lib/seraph'
  import Seraph from './Seraph.svelte'

  type TProps = { children?: Snippet }

  let { children }: TProps = $props()

  const NOISE = '▒'
  const NOISE_P = 0.4
  const GLYPHS = '▒░/\\|<>#'
  const DECODE_STEP_MS = 40
  const SIGNAL_LOST = 'signal lost'
  const Label = {
    Wake: 'Wake the choir',
    Silence: 'Silence the choir',
    Unavailable: 'Audio unavailable',
  } as const
  const LABELS = Object.values(Label)

  let reading = $state.raw<TReading | null>(null)
  let awake = $state(false)
  let unavailable = $state(false)
  let word = $state<string>(Status.Calm)
  let choir: TChoir | null = null
  let shown: TStatus = Status.Calm
  let changedAt = 0

  const readout = $derived(['observer', word, ...fields(reading)].join(' · '))
  const label = $derived.by(() => {
    if (unavailable) return Label.Unavailable
    return awake ? Label.Silence : Label.Wake
  })

  function onTick(r: TReading) {
    const now = performance.now()
    if (r.status !== shown) {
      shown = r.status
      changedAt = now
    }
    word = decode(r.status, (now - changedAt) / DECODE_STEP_MS)
    reading = r
    if (awake) choir?.agitate(r.v)
  }

  function toggle() {
    try {
      choir ??= createChoir()
      choir.set(!awake)
    } catch {
      unavailable = true
      return
    }
    awake = !awake
  }

  function fields(r: TReading | null) {
    if (!r) return []
    if (r.status === Status.Hiding) return [SIGNAL_LOST]

    const all = [
      `eyes ${r.eyes}/${r.total}`,
      `az ${String(r.az).padStart(3, '0')}°`,
      `v ${r.v.toFixed(2)}`,
    ]
    return r.noise ? all.map((f) => (Math.random() < NOISE_P ? NOISE.repeat(f.length) : f)) : all
  }

  function decode(text: string, done: number) {
    return [...text]
      .map((c, i) => (i < done ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('')
  }
</script>

<Seraph {onTick} />
<button aria-pressed={awake} onclick={toggle}>
  <span class="dot"></span>
  <span class="label">
    {#each LABELS as text (text)}
      <span class={{ off: text !== label }}>{text}</span>
    {/each}
  </span>
</button>
{@render children?.()}
<p class="readout">{readout}</p>

<style>
  button {
    font: inherit;
    color: var(--ink);
    background: var(--glass);
    backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid var(--glass-line);
    border-radius: 999px;
    box-shadow:
      inset 0 1px 0 var(--glass-edge),
      0 8px 24px var(--glass-shadow);
    min-height: 44px;
    padding: 0 20px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    pointer-events: auto;
    transition: transform 100ms ease-out;
  }

  button:active {
    transform: scale(0.97);
  }

  @media (prefers-reduced-transparency: reduce) {
    button {
      background: var(--bg);
      backdrop-filter: none;
    }
  }

  button:focus-visible {
    outline: 2px solid var(--acc);
    outline-offset: 3px;
  }

  .label {
    display: grid;
  }

  .label > span {
    grid-area: 1 / 1;
  }

  .off {
    visibility: hidden;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--mute);
  }

  button[aria-pressed='true'] .dot {
    background: var(--acc);
    box-shadow: 0 0 10px var(--acc);
  }

  .readout {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--mute);
  }
</style>
