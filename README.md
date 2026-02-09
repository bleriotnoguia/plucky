# Plucky Landing

A Next.js landing page with internationalization (i18n) support for English and French.

## Tech Stack

- **Next.js 15** — React framework
- **React 19** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS 4** — Styling
- **Lucide React** — Icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/           # Next.js app router
│   └── [locale]/  # Locale-based routes
├── components/    # React components
├── lib/           # Utilities and types
└── middleware.ts  # Locale handling
```

## Supported Locales

- English (en)
- French (fr)
