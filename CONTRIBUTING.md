# Contributing to INVOX

Thank you for helping improve INVOX — Premium Invoice Studio.

## Development Workflow

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```
3. Make focused, minimal changes following the existing TypeScript + React + Tailwind v4 architecture.

## Quality & Verification Checklist

Before submitting changes, run:

```bash
# ESLint (TypeScript-aware + React Hooks + security rules)
npm run lint

# Type-check (TypeScript 7 native tsc)
npm run typecheck

# Unit tests (calculations, GST, currency, validation, sanitization)
node --import tsx --test src/utils/*.test.ts

# Production build
npm run build
```

When changing invoice templates or styles:
- Keep all existing templates intact unless explicitly asked to remove one.
- Preserve A4 proportions (`794px × 1123px` at 96 dpi) and test print output (`@media print`) to ensure invoices fit cleanly without clipping or extra UI chrome.
- Never introduce `dangerouslySetInnerHTML`, unvalidated external URLs, or unsafe SVG rendering.

## Pull Requests

- Keep commits small and clearly described.
- Note any manual browser or print verification you ran.
- Do not commit `.env` files, API keys, `node_modules/`, `dist/`, or `.playwright-cli/` artifacts.
