# State Management Comparison: React Context API vs Zustand

A comprehensive monorepo demonstration comparing React Context API and Zustand state management patterns through two identical Todo applications.

## Quick Start

```bash
# Install dependencies
npm install

# Start both apps
npm run dev:context  # Context API app (localhost:3000)
npm run dev:zustand  # Zustand app (localhost:3001)

# Or run everything together
npm run dev
```

## Project Structure

```
taxxa-ai/
├── README.md                           # This file
├── package.json                        # Root package with workspaces
├── turbo.json                          # Turborepo configuration
├── .gitignore                          # Git ignore rules
│
├── packages/
│   └── shared-components/              # Shared package
│       ├── package.json
│       ├── tsconfig.json
│       ├── src/
│       │   ├── index.ts               # Export barrel
│       │   ├── types.ts               # TypeScript interfaces
│       │   ├── lib/
│       │   │   └── utils.ts           # Tailwind merge utility
│       │   └── components/
│       │       └── ui/                # shadcn/ui components
│       │           ├── button.tsx
│       │           ├── input.tsx
│       │           ├── checkbox.tsx
│       │           └── card.tsx
│       └── dist/                      # Compiled output
│
├── apps/
│   ├── context-app/                   # Context API implementation
│   │   ├── package.json
│   │   ├── next.config.js
│   │   ├── tsconfig.json
│   │   ├── tailwind.config.js
│   │   ├── postcss.config.js
│   │   └── src/
│   │       ├── app/
│   │       │   ├── layout.tsx         # App layout with Context Provider
│   │       │   ├── page.tsx           # Main page component
│   │       │   └── globals.css        # Tailwind styles (blue theme)
│   │       ├── context/
│   │       │   └── AppContext.tsx     # Context + useReducer setup
│   │       └── hooks/
│   │           └── useTodos.ts        # Custom hook abstracting context
│   │
│   └── zustand-app/                   # Zustand implementation  
│       ├── package.json
│       ├── next.config.js
│       ├── tsconfig.json
│       ├── tailwind.config.js
│       ├── postcss.config.js
│       └── src/
│           ├── app/
│           │   ├── layout.tsx         # App layout (no providers needed)
│           │   ├── page.tsx           # Main page component  
│           │   └── globals.css        # Tailwind styles (green theme)
│           └── store/
│               └── todoStore.ts       # Zustand store with middleware
│
└── node_modules/                      # Shared dependencies
```

## Development Commands

### Individual Apps
```bash
npm run dev:context          # Start Context app only
npm run dev:zustand          # Start Zustand app only
npm run build:context        # Build Context app only  
npm run build:zustand        # Build Zustand app only
```

### All Apps
```bash
npm run dev                  # Start all apps
npm run build                # Build all apps
npm run lint                 # Lint all packages
npm run typecheck            # Type check all packages
npm run test                 # Run tests (when available)
npm run clean                # Clean build outputs
```

### Shared Components
```bash
npm run dev:shared           # Watch mode for shared components
cd packages/shared-components && npm run build
```

## Technology Stack

### Core
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Turborepo** - Monorepo build system
- **npm workspaces** - Dependency management

### State Management
- **React Context API** + **useReducer** (Context app)
- **Zustand** with devtools & persist middleware (Zustand app)

### UI & Styling
- **shadcn/ui** - Component library
- **Radix UI** - Headless primitives
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icons

### Development
- **ESLint** - Linting
- **Autoprefixer** - CSS prefixes
- **PostCSS** - CSS processing

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm 7+ (for workspaces support)

### Installation
```bash
# Clone or download the project
cd taxxa-ai

# Install all dependencies (installs for entire monorepo)
npm install

# Build shared components
npm run build

# Start development servers
npm run dev:context &  # Background
npm run dev:zustand     # Foreground

# Or start both with turbo
npm run dev
```

### Accessing the Apps
- **Context API Demo**: http://localhost:3000
- **Zustand Demo**: http://localhost:3001
