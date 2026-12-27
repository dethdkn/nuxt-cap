<h1 align="center">nuxt-cap</h1>
<p align="center">🧢 Integrate Cap into your Nuxt websites/applications.</p>

<p align="center">
   <a href="https://rosa.dev.br">
      <img src="https://img.shields.io/badge/check me!-👻-F28AA9" alt="rosa.dev.br"/>
   </a>
   <a href="https://github.com/dethdkn/nuxt-cap/blob/main/LICENSE">
      <img src="https://img.shields.io/github/license/dethdkn/nuxt-cap?color=%233da639&logo=open%20source%20initiative" alt="License"/>
  </a>
   <a href="https://gitmoji.dev">
      <img src="https://img.shields.io/badge/gitmoji-%20😜%20😍-FFDD67" alt="Gitmoji"/>
   </a>
</p>
<h2 align="center">
   <a href="https://nuxt-cap.pages.dev/">
      📚 Full Documentation
   </a>
</h2>

## 🚀 Setup

Install `nuxt-cap` dependency to your project:

```sh
npx nuxt module add nuxt-cap
```

Or manually

1. Install with your favorite package manager:
   - **bun** : `bun add nuxt-cap`
   - npm : `npm i nuxt-cap`
   - pnpm : `pnpm add nuxt-cap`
   - yarn : `yarn add nuxt-cap`

2. Add it to your `modules` section in your `nuxt.config`:

```ts
export default defineNuxtConfig({
  modules: ['nuxt-cap'],
  cap: {
    // ...configs
  },
})
```

## ⚙️ Configuration

You can configure **nuxt-cap** in two ways:

### 1️⃣ Using `nuxt.config.ts`

Set the `apiEndpoint` directly in your Nuxt configuration:

```ts
export default defineNuxtConfig({
  cap: {
    apiEndpoint: 'https://cap.example.com/<KEY>/',
  },
})
```

---

### 2️⃣ Using an Environment Variable (Recommended)

```bash
NUXT_PUBLIC_CAP_API_ENDPOINT="https://cap.example.com/<KEY>/"
```

Because this uses **Nuxt runtimeConfig**, it supports runtime environment variables — meaning you can change the endpoint **after build time** without rebuilding your application.

### 🛡️ Instrumentation and Content Security Policy

When **Instrumentation** is enabled for your key, Cap runs a script in a hidden iframe that inherits your page's CSP. If your `script-src` uses a nonce (e.g. with [nuxt-security](https://nuxt-security.vercel.app/)), **nuxt-cap** detects it and passes it to the widget. No changes to your CSP are needed.

That iframe is isolated by default, so the script can't access your page, cookies or storage. An isolated iframe can't record interactions either, so keys that block automated interactions, AI agents or on behavior score reject the solve with `instr_isolated`. If you need those protections and trust your Cap server, disable the isolation:

```ts
export default defineNuxtConfig({
  cap: {
    isolate: false, // default: true
  },
})
```

Or use the environment variable `NUXT_PUBLIC_CAP_ISOLATE=false`.

### 📦 Custom WebAssembly URLs

The widget downloads its two WebAssembly solvers from jsDelivr. To load them from somewhere else, such as your own Cap server, set their URLs:

```ts
export default defineNuxtConfig({
  cap: {
    customWasmUrl: 'https://cap.example.com/assets/cap_wasm_bg.wasm',
    customHashwxUrl: 'https://cap.example.com/assets/hashwx.wasm',
  },
})
```

Or use the environment variables `NUXT_PUBLIC_CAP_CUSTOM_WASM_URL` and `NUXT_PUBLIC_CAP_CUSTOM_HASHWX_URL`.

## 🧩 `<Cap />` Component

This module auto-imports a component called:

```vue
<Cap />
```

## 📡 Emits

The component exposes four events:

- `@solve`
- `@error`
- `@reset`
- `@progress`

### Example

```vue
<script setup lang="ts">
  function onSolve(event: CapSolveEvent): void {
    console.log('Solved:', event)
  }

  function onError(event: CapErrorEvent): void {
    console.error('Error:', event)
  }

  function onReset(event: CapResetEvent): void {
    console.log('Reset:', event)
  }

  function onProgress(event: CapProgressEvent): void {
    console.log('Progress:', event)
  }
</script>

<template>
  <Cap @solve="onSolve" @error="onError" @reset="onReset" @progress="onProgress" />
</template>
```

## 🧱 Props

### `workerCount?: number`

Optional.

Defines how many Web Workers Cap should use to solve the proof-of-work challenge.

If not set, Cap defaults to:

```ts
navigator.hardwareConcurrency || 8
```

---

### `i18n?: object`

Optional.

Allows you to customize the widget language.

```ts
{
  verifyingLabel?: string
  initialState?: string
  solvedLabel?: string
  errorLabel?: string
  wasmDisabled?: string
  verifyAriaLabel?: string
  verifyingAriaLabel?: string
  verifiedAriaLabel?: string
  errorAriaLabel?: string
}
```

### Example

```vue
<template>
  <Cap
    :worker-count="4"
    :i18n="{
      verifyingLabel: 'Verificando...',
      solvedLabel: 'Verificado',
      errorLabel: 'Erro',
    }" />
</template>
```

## 🎨 Customizing Appearance

To customize Cap’s appearance, follow the official Cap widget styling guide:
[Styling](https://trycap.dev/guide/widget.html#styling)

## 🔄 Reset

To reset the Cap widget programmatically, you can use the provided helper function:

```ts
resetCap()
```

### Example

```vue
<script setup lang="ts">
  function handleReset(): void {
    // ...anything
    resetCap()
  }
</script>

<template>
  <button @click="handleReset">Reset Cap</button>

  <Cap />
</template>
```

Calling `resetCap()` will reset the current widget state, allowing the challenge to be solved again.

## 🪄 useCap composable

You can use the `useCap()` composable for programmatic mode.

It returns a Cap instance, similar to the one described in the official programmatic mode guide:

[Guide](https://trycap.dev/guide/programmatic.html)

You can call any available Cap instance method, such as `cap.solve()`.

### Example

```vue
<script setup lang="ts">
  const cap = useCap()

  async function testCap(): Promise<void> {
    if (!cap) return

    const { token } = await cap.solve()
    console.log(token)
  }
</script>

<template>
  <button @click="testCap">Solve Invisible Cap</button>
</template>
```

This allows you to manually trigger the proof-of-work challenge without rendering the `<Cap />` checkbox widget.

## 📝 License

Copyright © 2026 [Gabriel 'DethDKN' Rosa](https://github.com/dethdkn)\
This project is under [MIT license](https://github.com/dethdkn/nuxt-cap/blob/main/LICENSE)
