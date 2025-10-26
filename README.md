# Next.js Starter by Drix Ponteres

A modern, production-ready Next.js starter template built with TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- ⚡ **Next.js 16** with App Router
- 💎 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 🧩 **shadcn/ui** component library
- 🔤 **Inter** font from Google Fonts
- 📦 **Absolute imports** with `@/*`
- ✨ **ESLint + Prettier** configured
- 🚢 **Vercel-ready** deployment

## 📁 Project Structure

```
project-root/
├─ app/
│   ├─ layout.tsx          # Root layout with Inter font
│   ├─ page.tsx            # Home page
│   ├─ globals.css         # Global styles with Tailwind
│   └─ about/
│       └─ page.tsx        # About page
├─ components/
│   ├─ ui/                 # shadcn/ui components
│   └─ shared/             # Shared components
├─ lib/
│   └─ utils.ts            # Utility functions (cn helper)
├─ public/
│   └─ favicon.ico
├─ .env.example
├─ .gitignore
├─ components.json
├─ next.config.ts
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 20.9.0 or later (required for Next.js 16)
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🎨 Components

### Available UI Components

- **Button** - with variants (default, outline, ghost, destructive, link)
- **Card** - with Header, Title, Description, Content, Footer

### Using shadcn/ui

This project uses [shadcn/ui](https://ui.shadcn.com/) components. To add more components:

```bash
npx shadcn-ui@latest add [component-name]
```

Example:

```bash
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
```

## 🌐 Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Add your environment variables in `.env.local`:

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚢 Deployment

This project is ready to deploy to Vercel.

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and deploy

Or deploy manually:

```bash
npm run build
```

## 📝 License

MIT

## 👨‍💻 Author

**Drix Ponteres**
