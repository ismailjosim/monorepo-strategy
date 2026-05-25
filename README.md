# My Monorepo

A TypeScript monorepo built with pnpm workspaces and Turborepo. It contains multiple frontend apps, an Express API, and shared internal packages for UI components, utilities, ESLint rules, and TypeScript configuration.

## Tech Stack

- **Package manager:** pnpm
- **Task runner:** Turborepo
- **Language:** TypeScript
- **Frontend:** Next.js, React, Vite
- **Backend:** Express
- **Tooling:** ESLint, Prettier

## Project Structure

```txt
my-monorepo/
├── apps/
│   ├── api/      # Express API server
│   ├── blog/     # Vite + React blog app
│   ├── docs/     # Next.js documentation app
│   └── web/      # Next.js web app
├── packages/
│   ├── eslint-config/       # Shared ESLint configurations
│   ├── typescript-config/   # Shared TypeScript configurations
│   ├── ui/                  # Shared React components
│   └── utils/               # Shared utility functions
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── turbo.json
```

## Apps

### `web`

The main Next.js application.

- Location: `apps/web`
- Dev URL: `http://localhost:3000`
- Uses shared packages:
  - `@repo/ui`
  - `@myapp/utils`

### `docs`

A Next.js documentation app.

- Location: `apps/docs`
- Dev URL: `http://localhost:3001`
- Uses shared package:
  - `@repo/ui`

### `blog`

A Vite + React blog application.

- Location: `apps/blog`
- Default Vite dev URL: `http://localhost:5173`
- Uses shared package:
  - `@repo/ui`

### `api`

An Express API server.

- Location: `apps/api`
- Default URL: `http://localhost:5000`
- Health endpoint: `GET /health`
- Root endpoint: `GET /`

You can change the API port with a `PORT` environment variable.

## Shared Packages

### `@repo/ui`

Reusable React UI components shared across frontend apps.

Example import:

```tsx
import { Button } from '@repo/ui/button'
```

### `@myapp/utils`

Shared utility functions.

Current utilities:

- `formatDate(date: Date)`
- `slugify(text: string)`

Example import:

```ts
import { formatDate, slugify } from '@myapp/utils'
```

### `@repo/eslint-config`

Shared ESLint configurations used by the apps and packages.

### `@repo/typescript-config`

Shared TypeScript configuration presets.

## Prerequisites

Install the following before running the project:

- Node.js `18` or newer
- pnpm `9.0.0`

Check your versions:

```sh
node --version
pnpm --version
```

## Installation

From the repository root:

```sh
pnpm install
```

## Development

Run all development servers through Turborepo:

```sh
pnpm dev
```

Run a single app:

```sh
pnpm turbo dev --filter=web
pnpm turbo dev --filter=docs
pnpm turbo dev --filter=blog
pnpm turbo dev --filter=@myapp/api
```

## Build

Build all apps and packages:

```sh
pnpm build
```

Build a single workspace:

```sh
pnpm turbo build --filter=web
pnpm turbo build --filter=docs
pnpm turbo build --filter=blog
pnpm turbo build --filter=@myapp/api
```

## Linting

Run linting across the monorepo:

```sh
pnpm lint
```

Run linting for one workspace:

```sh
pnpm turbo lint --filter=web
pnpm turbo lint --filter=docs
pnpm turbo lint --filter=blog
```

## Type Checking

Run TypeScript checks across supported workspaces:

```sh
pnpm check-types
```

Run type checks for one workspace:

```sh
pnpm turbo check-types --filter=web
pnpm turbo check-types --filter=docs
pnpm turbo check-types --filter=@repo/ui
```

## Formatting

Format TypeScript, TSX, and Markdown files:

```sh
pnpm format
```

## Useful Commands

```sh
# Install dependencies
pnpm install

# Start all dev servers
pnpm dev

# Build everything
pnpm build

# Lint everything
pnpm lint

# Check TypeScript types
pnpm check-types

# Format supported files
pnpm format
```

## Adding New Code

### Add a new shared UI component

Create a component inside `packages/ui/src`.

Because `@repo/ui` exports files with this pattern:

```json
"./*": "./src/*.tsx"
```

a file like:

```txt
packages/ui/src/card.tsx
```

can be imported as:

```tsx
import { Card } from '@repo/ui/card'
```

### Add a new utility

Export the utility from:

```txt
packages/utils/src/index.ts
```

Then import it in an app:

```ts
import { slugify } from '@myapp/utils'
```

## Environment Variables

The API app uses `dotenv`, so environment variables can be placed in an `.env` file inside `apps/api`.

Example:

```env
PORT=5000
```

## Notes

- `node_modules`, build output, `.next`, and Turborepo cache files should not be committed.
- Use workspace dependencies with `workspace:*` when one app or package depends on another local package.
- Run commands from the monorepo root unless a command specifically says otherwise.
