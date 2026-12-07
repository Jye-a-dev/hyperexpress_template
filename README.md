# HyperExpress TypeScript Server Template

Template backend hiệu năng cao sử dụng **HyperExpress** (trên nền `uWebSockets.js`), **TypeScript 6** (ESM thuần), **Zod v4**, **OpenAPI 3.1 / Swagger UI**, và **Pino Logger**, được thiết kế theo kiến trúc Feature-Based Hybrid.

## Công nghệ sử dụng

- **Core:** `hyper-express` (`^7.0.2`), `dotenv` (`^18.0.10`)
- **Validation & OpenAPI:** `zod` (`^4.6.7`), `@asteasolutions/zod-to-openapi` (`^9.1.0`), `swagger-ui-dist` (`^5.36.0`)
- **Logging:** `pino` (`^10.4.0`), `pino-pretty` (`^13.2.0`)
- **Build & Dev:** `typescript` (`^6.0.3`), `tsup` (`^9.0.0`), `tsx` (`^4.23.15`), `@types/node` (`^26.6.11`)
- **Code Quality & Git Hooks:** `eslint` (`^10.16.0`), `typescript-eslint` (`^8.75.0`), `eslint-config-prettier` (`^10.1.9`), `prettier` (`^3.10.2`), `husky` (`^9.1.7`), `lint-staged` (`^17.7.0`), `@commitlint/cli` (`^21.3.0`)

## Cấu trúc thư mục

```text
src/
├── config/
│   └── env.ts                  # Validate biến môi trường fail-fast bằng Zod
├── common/
│   ├── errors/                 # AppError & các HTTP error classes
│   ├── middlewares/            # CORS, Security Headers, Rate Limit, Logger, Request ID, Validate, Error Handler
│   ├── openapi/                # OpenAPI 3.1 registry & Swagger UI controller (/docs, /docs-json)
│   └── utils/                  # Logger (Pino) & Unified API Response ({ success, data, message, timestamp })
├── modules/
│   ├── health/                 # GET /api/health
│   └── example/                # CRUD mẫu (GET, GET /:id, POST, PATCH /:id, DELETE /:id)
├── app.ts                      # Khởi tạo HyperExpress server, middlewares & routes
└── server.ts                   # Entry point & graceful shutdown
```

## Cài đặt & Chạy dự án

1. Yêu cầu **Node.js >= 22** (khuyến nghị dùng `.nvmrc`):

```bash
nvm use
npm install
```

2. Cấu hình biến môi trường (mặc định đã có `.env` và `.env.example` với `PORT=3000`):

```bash
cp .env.example .env
```

3. Chạy ở chế độ development:

```bash
npm run dev
```

4. Build và chạy production:

```bash
npm run build
npm start
```

## Tài liệu API (Swagger / OpenAPI 3.1)

- **Swagger UI:** `http://localhost:3000/docs`
- **OpenAPI 3.1 JSON:** `http://localhost:3000/docs-json`
- **Health Check:** `http://localhost:3000/api/health`
- **Example CRUD:** `http://localhost:3000/api/examples`

## Scripts

- `npm run dev` — Chạy dev server với `tsx watch`
- `npm run build` — Build ESM bundle ra `dist/` bằng `tsup`
- `npm start` — Chạy bản build production (`node dist/server.js`)
- `npm run type-check` — Kiểm tra kiểu dữ liệu TypeScript (`tsc --noEmit`)
- `npm run lint` — Kiểm tra ESLint
- `npm run format` — Format code bằng Prettier
