# Security Policy

## Scope & Architecture

INVOX — Premium Invoice Studio is a **client-side React SPA** with no backend server, database, API routes, or user authentication. All invoices, business profiles, settings, logos, and signatures are stored in the user's browser `localStorage` (`invox-studio-storage-v1`).

Because there is no server-side API storing customer data, the primary security boundary is the browser origin hosting the built static assets.

## Reporting a Vulnerability

If you discover a security issue (such as unsafe SVG handling, backup import validation bypass, or cross-site scripting):

1. Do **not** open a public issue containing exploit payloads targeting live deployments.
2. Share a minimal reproduction privately with the repository maintainer, including browser version, steps to reproduce, and expected vs. actual behavior.
3. Allow reasonable time for triage and a fix before public disclosure.

## Built-In Protections

- **No unsafe DOM injection**: React renders all invoice and form fields as escaped text. ESLint explicitly forbids `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, and `javascript:` URLs.
- **Image upload & SVG sanitization** (`src/utils/image.ts`, `src/utils/validation.ts`):
  - Only `image/png`, `image/jpeg`, `image/webp`, and `image/svg+xml` MIME types are accepted.
  - Uploaded and imported SVGs are scanned and rejected if they contain `<script>`, `<foreignObject>`, `<iframe>`, `<object>`, `<embed>`, `<link>`, `<meta>`, `<base>`, inline event handlers (`on*=`), `javascript:` / `vbscript:` URIs, `data:text/html`, or external `http://`, `https://`, or protocol-relative `//` `href` / `xlink:href` references (checked with a linear-time parser to avoid regex backtracking).
  - Image data URLs are strictly allowlist-checked (`data:image/(png|jpeg|jpg|webp|svg+xml);base64,...`) and length-capped.
- **Validated JSON backup import & storage rehydration** (`src/utils/validation.ts`, `src/store/invoiceStore.ts`):
  - Backup files are capped at 5 MB and checked for `.json` extension / MIME type.
  - Objects are rebuilt using explicit field allowlists (never spreading untrusted JSON onto state), preventing unexpected keys or prototype pollution.
  - Enums (`currency`, `status`, `taxMode`, `templateId`, `theme`), ISO dates, string lengths, and numeric ranges are validated and clamped.
  - Corrupted or tampered `localStorage` entries fall back cleanly on startup via Zustand `merge`.
- **Safe filenames**: Exported PDF filenames and print titles pass through `sanitizeInvoiceFilename` (`INVOX-[ALPHANUMERIC].pdf`, capped at 64 characters).
- **Error recovery**: A top-level React `ErrorBoundary` catches unexpected rendering errors without exposing stack traces or deleting local data.
- **Static & security linting**: ESLint (`npm run lint`) runs TypeScript-aware checks (`typescript-eslint` `recommendedTypeChecked` via `@typescript/typescript6`), React Hooks rules, and `eslint-plugin-security`. Type checking (`npm run typecheck`) runs native TypeScript 7 (`tsc --noEmit`).

## `localStorage` Security & Data Privacy

- **Unencrypted storage**: All invoice records, client names/addresses/GSTINs, bank details text, business logos, and signatures are stored as **plain JSON in browser `localStorage`** under key `invox-studio-storage-v1`. They are **not encrypted at rest**.
- **Exposure risks**: Any person with access to the browser profile/DevTools, any malicious browser extension with host access, or any script running on the same origin (e.g., if a hosting platform injects scripts or an XSS vulnerability were introduced) can read or modify `localStorage`.
- **Shared devices**: Do **not** store highly sensitive information (such as banking passwords, API keys, private identity numbers, or confidential client records) when using INVOX on a shared or public device. Use **Settings → Clear local data** (or clear browser site data) when finished, and keep personal backups offline.
- **No cloud sync**: Data never leaves the browser unless you explicitly export a JSON backup, download a PDF, or print.

## Content Security Policy (CSP) & HTTP Security Headers

The repository includes `public/_headers` with the following headers:

```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none';
```

### CSP Directive Justification

| Directive | Value | Purpose / Exceptions |
| --- | --- | --- |
| `default-src` | `'self'` | Restricts unspecified resource types to the app origin. |
| `script-src` | `'self'` | **No `'unsafe-inline'` and no `'unsafe-eval'`.** All JS bundles (including lazy-loaded `html2canvas` and `jspdf`) load from `'self'`. Inline `onload` handlers were removed from `index.html`. |
| `style-src` | `'self' 'unsafe-inline' https://fonts.googleapis.com` | **Unavoidable exception (`'unsafe-inline'`):** All 16 invoice print templates and `framer-motion` animations apply React inline `style` attributes at runtime, and `html2canvas` reads computed/inline styles during PDF export. Google Fonts CSS is loaded from `fonts.googleapis.com`. |
| `font-src` | `'self' https://fonts.gstatic.com data:` | Allows `Manrope`, `JetBrains Mono`, and `Playfair Display` webfonts plus `data:` font fallbacks. |
| `img-src` | `'self' data: blob:` | Required for uploaded/imported base64 logos and signatures (`data:image/...`), canvas signature output, and `html2canvas`/`jsPDF` image processing (`blob:`/`data:`). External image URLs are blocked. |
| `connect-src` | `'self'` | App makes no external API calls. |
| `frame-ancestors` | `'self'` | Blocks cross-origin clickjacking (see note below if embedding in an external preview iframe). |
| `base-uri` | `'self'` | Prevents `<base>` URL hijacking. |
| `form-action` | `'self'` | Prevents unexpected cross-origin form submissions. |
| `object-src` | `'none'` | Disables legacy plugins (`<object>`, `<embed>`). |

> **Embedding note:** If deploying inside a cross-origin preview iframe (such as a hosted sandbox), adjust `X-Frame-Options` and `frame-ancestors` explicitly for that trusted parent origin.

> **HSTS recommendation:** When serving over HTTPS on a dedicated production domain, enable `Strict-Transport-Security: max-age=31536000; includeSubDomains` at your CDN or web server once HTTPS is confirmed everywhere.

## Production Hosting Compatibility

`public/_headers` is **not** universally honored across hosting providers:

| Provider | Uses `public/_headers`? | Required Separate Configuration |
| --- | --- | --- |
| **Netlify** | Yes (copies `dist/_headers`) | Verify SPA fallback (`/* /index.html 200` via `public/_redirects` or `netlify.toml`) separately. |
| **Cloudflare Pages** | Yes (reads `dist/_headers`) | SPA routing is automatic unless a custom `404.html` overrides it; verify headers in response inspector after deploy. |
| **Vercel** | **No** | Configure the exact headers and SPA rewrite (`"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]`) inside `vercel.json` under `"headers"`. |
| **Nginx / Apache / Caddy** | **No** | Add headers directly in server config (`add_header ... always;` in Nginx) and configure `try_files $uri /index.html;`. |
| **Cloud Run / Static Container / S3 + CloudFront** | **No** | Configure a CloudFront Response Headers Policy, reverse-proxy middleware, or container web server (e.g., Nginx/Caddy) to emit the headers and serve `index.html` for client routes. |
| **GitHub Pages** | **No** | GitHub Pages does not allow custom HTTP response headers; place a reverse proxy/CDN (e.g., Cloudflare) in front if HTTP security headers are required. |

Example `vercel.json` snippet (not committed in this repo since no deployment target is configured):

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none';"
        }
      ]
    }
  ]
}
```

## Starter Dependencies Status

The following packages remain in `package.json` with **zero imports** in `src/`, `vite.config.ts`, or any server file:

- `@google/genai`
- `dotenv`
- `express`
- `@types/express`

They originate from the AI Studio full-stack starter template (`metadata.json` also lists `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` and `.env.example` lists `GEMINI_API_KEY`). Because the external hosting platform's runtime/template expectations cannot be verified solely from this repo, **none of these four packages were removed**. If deploying independently as a static SPA, verify whether you need them before pruning.

## Known Limitations

- `localStorage` data is unencrypted and accessible to same-origin scripts and anyone using the browser profile.
- `style-src` includes `'unsafe-inline'` due to inline styles used by React invoice templates, `framer-motion`, and `html2canvas`.
- `public/_headers` is a template file and is not enforced by `vite preview`, Vercel, Nginx, or Cloud Run without separate server/CDN configuration.
- `security/detect-object-injection` is disabled in `eslint.config.js` to avoid excessive false positives on TypeScript-typed static record lookups.
- Residual risk always exists with client-side browser apps and third-party npm dependencies; keep dependencies updated and audit after changes.
