<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { TChoir } from '../lib/choir'
  import type { TReading } from '../lib/seraph'

  import { createChoir } from '../lib/choir'
  import { seraph, Status } from '../lib/seraph'

  type TProps = { children?: Snippet }

  let { children }: TProps = $props()

  const NOISE = '▒▒▒▒'
  const Label = {
    Wake: 'Wake the choir',
    Silence: 'Silence the choir',
    Unavailable: 'Audio unavailable',
  } as const
  const LABELS = Object.values(Label)

  let reading = $state.raw<TReading | null>(null)
  let awake = $state(false)
  let unavailable = $state(false)
  let choir: TChoir | null = null

  const readout = $derived(
    reading
      ? `observer · ${reading.noise ? NOISE : reading.status} · x ${reading.x.toFixed(3)} y ${reading.y.toFixed(3)} · v ${reading.v.toFixed(2)}`
      : `observer · ${Status.Calm}`,
  )
  const label = $derived.by(() => {
    if (unavailable) return Label.Unavailable
    return awake ? Label.Silence : Label.Wake
  })

  function onTick(r: TReading) {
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
</script>

<canvas aria-hidden="true" {@attach (c) => seraph(c, onTick)}></canvas>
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
  canvas {
    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
  }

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
