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
