# INVOX — Premium Invoice Studio

Client-side invoicing application built with React, TypeScript, Vite, Tailwind CSS, Zustand, Framer Motion, React Router, jsPDF, and html2canvas. All invoices, business details, settings, and uploaded logos/signatures are stored locally in browser `localStorage` with JSON backup export and import.

## Features

- **Multi-page workspace** using React Router (`/` landing, `/templates`, `/create`, `/create/:id`, `/dashboard`, `/invoices`, `/business-profile`, `/settings`, and a 404 fallback).
- **16 A4 invoice templates** across classic and Creative & Modern styles: Minimal Pro, Royal Black, Modern Gradient, Editorial, Corporate Blue, Creative Studio, 3D Aurora, Neon Edge, Color Pop, Glass Studio, Gradient Flow, Creative Agency, Pastel Dream, 3D Abstract, Midnight Luxe, and Swiss Modern.
- **Indian GST calculations**: automatic switching between intra-state (`CGST + SGST`), inter-state (`IGST`), and non-taxable modes based on seller state and Place of Supply, GSTIN format check and state inference, per-item discounts, shipping charges, GST slab summary, and amount in words (`INR`, `USD`, `EUR`, `GBP`).
- **Live A4 preview** synchronized with the invoice editor, including mobile Edit/Preview toggle.
- **PDF export & native print**: on-demand `html2canvas` + `jsPDF` download (`INVOX-[NUMBER].pdf`) and `@media print` A4 stylesheet for `window.print()`.
- **Local persistence & backups**: Zustand persisted to `localStorage` (`invox-studio-storage-v1`) with allowlist-validated JSON export/import and data reset.
- **Brand assets**: PNG/JPG/WebP/SVG logo upload with image resizing and SVG safety checks, plus a canvas signature pad.
- **Theme support**: light and dark UI modes (exported PDFs and printed documents preserve the template's print colors).

## Tech Stack

- React 19 & TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM 7
- Zustand 5 (`persist` middleware)
- Framer Motion 15
- Lucide React
- `html2canvas` & `jspdf` (dynamically imported only on PDF export)

## Project Structure

```text
.
├── eslint.config.js            # ESLint config (TypeScript-aware + security rules)
├── index.html                  # HTML entry point & Google Fonts links
├── metadata.json               # App metadata
├── package.json                # Scripts & dependencies
├── public/_headers             # Security headers (Netlify / Cloudflare Pages format)
├── src/
│   ├── App.tsx                 # Routes, ThemeSync, ErrorBoundary
│   ├── main.tsx                # React mount entry point
│   ├── index.css               # Tailwind v4 setup & @media print rules
│   ├── components/
│   │   ├── animations/         # PageTransition & TiltCard
│   │   ├── common/             # ErrorBoundary, ConfirmModal, ScaledInvoicePreview, ToastViewport
│   │   ├── editor/             # LineItemsEditor, SignaturePadModal
│   │   ├── layout/             # AppShell, SiteHeader, SiteFooter
│   │   └── templates/          # 16 invoice templates, InvoiceDocument, TemplateMiniPreview, shared, templateUtils
│   ├── hooks/                  # useDebouncedValue
│   ├── pages/                  # Route pages
│   ├── store/                  # invoiceStore (Zustand + localStorage), toastStore
│   ├── types/                  # Invoice, item, settings, and template types
│   └── utils/                  # calculations, gst, currency, constants, image, pdf, validation + tests
└── vite.config.ts              # Vite build config
```

## Getting Started

### Prerequisites

- Node.js 20+ (tested with Node's built-in `node:test` runner and `tsx`)
- npm or Bun

### Install & Run

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

## Available Scripts

- `npm run dev` — Start Vite development server on port 3000.
- `npm run build` — Build production static bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run ESLint across `src/` with TypeScript-aware rules (`recommendedTypeChecked` via `@typescript/typescript6`), React Hooks rules, and `eslint-plugin-security`.
- `npm run typecheck` — Run native TypeScript 7 type-checking (`tsc --noEmit`).
- `npm run clean` — Remove `dist/` build artifacts.
- `node --import tsx --test src/utils/*.test.ts` — Run unit tests for calculations, GST logic, currency formatting, validation, SVG safety, backup sanitization, and filename sanitization.

## Environment Variables

No environment variables are required for core client-side invoicing functionality. The repository includes `.env.example` from the starter template; never commit `.env` files containing secrets.

## Usage

1. Visit **Business Profile** (`/business-profile`) to save your company details, GSTIN, bank details, logo, and signature.
2. Browse **Templates** (`/templates`) to filter and preview all 16 templates, then choose **Use Template** or set a default.
3. Create or edit invoices at `/create` (or `/create/:id`), adjust items, GST mode, discounts, shipping, and notes.
4. Click **Save Invoice** to store locally, **Print** for native A4 browser printing, or **Download PDF** for `INVOX-[NUMBER].pdf`.
5. Manage records in **Dashboard** (`/dashboard`) and **Invoices** (`/invoices`) with search, status filters, duplication, and deletion.
6. Use **Settings** (`/settings`) to switch Light/Dark mode, configure defaults, export/import JSON backups, or clear local browser data.

## Security & Privacy Notes

- All invoice data stays in your browser's `localStorage` under key `invox-studio-storage-v1` as **unencrypted JSON**. There is no backend database, user account system, or automatic cloud sync. Avoid storing highly sensitive data when using shared or public devices, and use **Settings → Clear local data** when finished.
- Uploaded SVGs are inspected to reject scripts, event handlers, embedded HTML, and external URLs before storing.
- JSON backup imports are size-limited (5 MB) and allowlist-sanitized for valid fields, data URLs, template IDs, statuses, dates, and numeric bounds.
- Corrupted or modified `localStorage` data is sanitized on load so the app falls back cleanly instead of crashing.
- For Content Security Policy details, unavoidable exceptions, and per-provider hosting header setup (Netlify, Cloudflare Pages, Vercel, Nginx, Cloud Run, GitHub Pages), see `SECURITY.md`.

## Deployment

Build the static bundle with:

```bash
npm run build
```

Serve the `dist/` directory on any static host configured with SPA fallback routing to `index.html` and the HTTP headers documented in `SECURITY.md`.

## Contributing

See `CONTRIBUTING.md` for workflow, testing, and pull request guidelines.

## License

No open-source license has been declared for this repository yet. All rights remain reserved by the repository owner unless a license file is added.
