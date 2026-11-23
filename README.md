# Discord-Utils

> **Note:** Discord-Utils is built strictly for educational purposes. Do not use this project for abuse, self-botting, credential harvesting, or anything that breaks the Discord Terms of Service.

Discord-Utils is a TypeScript monorepo containing utilities for working with Discord data and tooling. It uses pnpm workspaces and Turborepo to manage a Next.js frontend, a NestJS (Fastify) backend API, and a shared package for schemas and helper functions.

## Repository Structure

```text
Discord-Utils/
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md   # Pull request checklist
│   └── workflows/
│       └── ci.yml                 # CI workflow (format, lint, typecheck, test, build)
├── apps/
│   ├── frontend/                  # Next.js App Router + React + Tailwind CSS v4
│   │   ├── .env.example
│   │   ├── .gitignore             # Frontend ignores (.next, out, next-env.d.ts)
│   │   ├── next.config.ts         # Security headers, AVIF/WebP, standalone output
│   │   └── src/
│   │       ├── app/               # App Router pages, layout, loading, error, not-found
│   │       ├── components/        # Interactive client components
│   │       └── lib/               # Typed API client with Zod validation
│   └── backend/                   # NestJS + Fastify REST API
│       ├── .env.example
│       ├── .gitignore             # Backend ignores (dist, coverage, .env*)
│       ├── nest-cli.json          # SWC compiler config with type checking
│       └── src/
│           ├── config/            # Startup Zod env validation
│           ├── database/          # Mongoose MongoDB connection setup
│           ├── common/            # Exception filter and HTTP logging interceptor
│           └── modules/           # Feature modules (auth, users, sessions, oauth, health, snowflake)
├── packages/
│   └── shared/                    # @discord-utils/shared (Zod schemas, DTOs, utilities)
│       ├── .gitignore
│       └── src/
├── AGENTS.md                      # Engineering rules and repo overview for coding agents
├── CONTRIBUTING.md                # Development setup, commit rules, and PR guidelines
├── SECURITY.md                    # Security policy and vulnerability reporting
├── package.json                   # Root scripts and workspace tooling
├── pnpm-workspace.yaml            # Workspace package definitions
├── tsconfig.base.json             # Base TypeScript compiler options
└── turbo.json                     # Turborepo task pipeline
```

## Setup Details

### Frontend (`apps/frontend`)

- **Next.js App Router:** Pages default to Server Components, with `'use client'` isolated to interactive leaf components.
- **Asset and Font Loading:** Uses `next/font/google` (`Inter` and `JetBrains Mono`) with `display: 'swap'`, AVIF/WebP image support, and `optimizePackageImports` for `lucide-react`.
- **Headers and Build Output:** Configures `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, disables `X-Powered-By`, and builds with `output: 'standalone'` for container deployments.

### Backend (`apps/backend`)

- **Fastify Adapter:** Runs NestJS on `@nestjs/platform-fastify` with a 1 MiB body limit and 30s request timeout.
- **Database & Auth:** Connects to MongoDB via `@nestjs/mongoose` with `users`, `sessions` (soft-logged-out with `isActive` / `status` history preserved), and `oauth` (AES-256-GCM encrypted Discord tokens) collections, plus official Discord OAuth2 login backed by HTTP-only session cookies (`@fastify/cookie`).
- **Middleware:** Registers `@fastify/helmet`, `@fastify/compress` (Brotli/Gzip), `@fastify/cookie`, allowlisted `@fastify/cors`, and global `@nestjs/throttler` rate limiting.
- **Validation and Logging:** Validates env vars at boot with Zod, applies global `ValidationPipe` (`whitelist` + `forbidNonWhitelisted`), normalizes errors through `AllExceptionsFilter`, logs request timings with request IDs, enables graceful shutdown hooks, and versions routes under `/api/v1`.
- **Tooling and Docs:** Compiles with SWC, tests with Vitest (`unplugin-swc`), and serves Swagger docs at `/api/docs` outside production.

### Shared Package (`packages/shared`)

- Holds shared Zod schemas (`HealthResponseSchema`, `ApiErrorSchema`, `SnowflakeIdSchema`, `AuthMeResponseSchema`, `LogoutResponseSchema`), TypeScript types, and pure helpers like `decodeSnowflake` and `buildDiscordAvatarUrl` so both apps stay in sync.

## Requirements

- Node.js `>= 22.0.0`
- pnpm `>= 10.0.0`
- MongoDB (local instance or MongoDB Atlas)
- A Discord Developer Application (OAuth2 Client ID & Secret) for Discord sign-in

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the example environment files:

   ```bash
   cp apps/backend/.env.example apps/backend/.env
   cp apps/frontend/.env.example apps/frontend/.env.local
   ```

   On Windows PowerShell, use `Copy-Item` instead of `cp`.

3. Build the shared package once, then start the dev servers:

   ```bash
   pnpm --filter @discord-utils/shared build
   pnpm dev
   ```

   Local URLs:
   - Frontend: http://localhost:3000
   - Backend health check: http://localhost:4000/api/v1/health
   - Swagger docs: http://localhost:4000/api/docs

## Scripts

Run these from the repository root:

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `pnpm dev`          | Run frontend, backend, and shared watcher in parallel |
| `pnpm dev:frontend` | Run only the Next.js dev server                       |
| `pnpm dev:backend`  | Run only the NestJS API in watch mode                 |
| `pnpm build`        | Build all workspaces in dependency order              |
| `pnpm lint`         | Run ESLint across all workspaces                      |
| `pnpm typecheck`    | Run `tsc --noEmit` across all workspaces              |
| `pnpm test`         | Run Vitest suites across all workspaces               |
| `pnpm format`       | Format files with Prettier                            |
| `pnpm format:check` | Check Prettier formatting without modifying files     |
| `pnpm clean`        | Remove build outputs and Turborepo caches             |

## API Endpoints

| Method | Path                            | Description                                                                                            |
| ------ | ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `GET`  | `/api/v1/health`                | Returns service status, version, environment, and uptime                                               |
| `GET`  | `/api/v1/snowflake/:id`         | Decodes a 64-bit Discord Snowflake ID into timestamp, worker, process, increment, and binary bitfields |
| `GET`  | `/api/v1/auth/discord`          | Starts Discord OAuth2 sign-in with CSRF state cookie                                                   |
| `GET`  | `/api/v1/auth/discord/callback` | Exchanges Discord OAuth2 code, persists `users`/`oauth`/`sessions`, sets session cookie, redirects     |
| `GET`  | `/api/v1/auth/me`               | Validates active session cookie, updates `lastActiveAt`, and returns current user + session summary    |
| `POST` | `/api/v1/auth/logout`           | Marks the session inactive (`isActive: false`, `status: 'logged_out'`) without deleting it             |
| `GET`  | `/api/docs`                     | Swagger UI (disabled in production by default)                                                         |

## Docs

- [CONTRIBUTING.md](./CONTRIBUTING.md): Workflow, coding standards, commit style, and PR checklist.
- [SECURITY.md](./SECURITY.md): Security practices and how to report vulnerabilities.
- [AGENTS.md](./AGENTS.md): Architecture notes and coding rules for automated agents.
