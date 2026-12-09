# The Frozen Coordinates

A production-ready, responsive UNI6CTF expedition archive built with Next.js, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run lint
npm run build
npm start
```

The flag transformer uses the browser Web Crypto API. It hashes the complete UTF-8 original flag and produces a lowercase 64-character SHA-256 digest wrapped in `UNI6CTF{}`. No flag is transmitted to or stored by any server.

Deploy with HTTPS because `crypto.subtle` is generally unavailable in insecure contexts.

The `/archive/samples` route contains five clearly labeled synthetic demo fixtures defined in `src/lib/demoSpecimens.ts`, and `/field-notes` documents the hashing and privacy behavior. The transformer can mask/unmask input, copy the digest separately, download the generated result, and show a tab-only history of generated hashes. It does not retain original inputs or send flags to external services; the project intentionally has no backend.
