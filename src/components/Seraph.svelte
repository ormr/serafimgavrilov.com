<script lang="ts">
  import type { TReading } from '../lib/seraph'

  import { seraph } from '../lib/seraph'

  type TProps = { onTick?: (reading: TReading) => void; hidden?: boolean }

  let { onTick = () => {}, hidden = false }: TProps = $props()
</script>

<canvas aria-hidden="true" {@attach (c) => seraph(c, onTick, { hidden })}></canvas>

<style>
  canvas {
    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
  }
</style>
