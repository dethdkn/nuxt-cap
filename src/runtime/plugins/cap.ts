import { defineNuxtPlugin, useRuntimeConfig } from '#imports'
import type { CapClass } from '@/src/runtime/types/Cap'

import '@cap.js/widget'

declare global {
  var Cap: CapClass | undefined
}

const { window } = globalThis

window.CAP_SCRIPT_NONCE ??= document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce ?? ''

window.CAP_ISOLATE ??= true

export default defineNuxtPlugin(() => {
  const { cap } = useRuntimeConfig().public
  if (cap?.isolate === false) window.CAP_ISOLATE = false

  const { Cap } = globalThis
  return {
    provide: {
      cap: Cap,
    },
  }
})
