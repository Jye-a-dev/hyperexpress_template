# AGENTS.md — HyperExpress TypeScript Template

## Stack & Runtime

- **Runtime:** Node.js >= 22 (`"type": "module"` ESM only; never use `require`, `module.exports`, or `__dirname`).
- **Framework:** `hyper-express` (v7+, powered by `uWebSockets.js`).
- **Validation & Docs:** `zod` (v4) + `@asteasolutions/zod-to-openapi` (OpenAPI 3.1 at `/docs-json`, Swagger UI at `/docs`).
- **Logging:** `pino` + `pino-pretty` with `X-Request-ID` tracing.

## Architecture (Feature-Based Hybrid)

- `src/config/env.ts`: Fail-fast Zod validation for `.env`. Always import `env` from `@/config/env` instead of `process.env`.
- `src/common/`: Shared errors (`AppError`), API response helpers (`sendSuccess`, `sendError`), middlewares (CORS, security headers, rate limit, request ID, logger, Zod validator, error handler), and OpenAPI registry/Swagger controller.
- `src/modules/<feature>/`: Feature slices with `routes/`, `controllers/`, `services/`, `schemas/`, `types/`.
- Keep routes and controllers thin: validate via `validate(...)` middleware, delegate business logic to `services/`, return `{ success, data, message, timestamp }` via `sendSuccess()`.

## Coding Standards

- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`), path alias `@/*` -> `./src/*`.
- Register every new endpoint in `openApiRegistry` inside `src/modules/<feature>/schemas/*.schema.ts`.
- Never swallow errors; throw `AppError` subclasses (`BadRequestError`, `NotFoundError`, `ConflictError`, etc.) and let `globalErrorHandler` format the response.
- Never hardcode secrets or change `.env` / `.env.example` default `PORT=3000`.

## Verification Commands

- `npm run type-check` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint v10 flat config check
- `npm run format` — Prettier formatting
- `npm run build` — Bundle ESM output to `dist/server.js` via `tsup`
- `npm run dev` — Hot-reload dev server via `tsx watch`
