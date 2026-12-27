import { defineNuxtPlugin, useRuntimeConfig } from '#imports'
import type { CapClass } from '@/src/runtime/types/Cap'

declare global {
  var Cap: CapClass | undefined
}

const { window } = globalThis

window.CAP_SCRIPT_NONCE ??= document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce ?? ''

window.CAP_ISOLATE ??= true

export default defineNuxtPlugin(async () => {
  const { cap } = useRuntimeConfig().public
  if (cap?.isolate === false) window.CAP_ISOLATE = false
  if (cap?.customWasmUrl) window.CAP_CUSTOM_WASM_URL = cap.customWasmUrl
  if (cap?.customHashwxUrl) window.CAP_CUSTOM_HASHWX_URL = cap.customHashwxUrl

  await import('@cap.js/widget')

  const { Cap } = globalThis
  return {
    provide: {
      cap: Cap,
    },
  }
})
