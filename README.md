# 🚀 GOTS Monorepo Starter Kit

> **Go + TypeScript** full-stack monorepo starter kit — production-ready architecture with authentication, API documentation, and modern frontend tooling.

---

## Overview

Starter kit untuk membangun aplikasi full-stack menggunakan arsitektur monorepo. Backend menggunakan **Go (Echo)** dan frontend menggunakan **React (TanStack)**, dikelola dalam satu repository dengan **pnpm workspaces** dan **Nx** sebagai build orchestrator.

```
monorepo_gots_starterkit/
├── apps/
│   ├── api/           ← Go REST API (Echo + GORM + PostgreSQL)
│   └── platform/      ← React SPA (TanStack Router + Vite + Tailwind v4)
├── docs/              ← Dokumentasi pengembangan produk
├── docker-compose.yml         ← Stack production-style (DB + API + Platform)
├── docker-compose.dev.yml     ← Stack development (hot reload)
├── .github/workflows/ci.yml   ← CI: check, typecheck, story test, build
├── .agents/ / .claude/        ← Skill agent (Modern Web Guidance)
├── .mcp.json                  ← Konfigurasi Chrome DevTools MCP (Claude Code)
├── .zed/settings.json         ← Konfigurasi Chrome DevTools MCP (Zed)
├── nx.json            ← Nx build orchestrator config
├── pnpm-workspace.yaml
├── package.json
├── AGENTS.md          ← Panduan untuk coding agent
└── .env               ← Shared environment variables
```

---

## Tech Stack

### Backend (`apps/api`)

| Kategori       | Teknologi                                                          |
|----------------|--------------------------------------------------------------------|
| Language       | Go 1.25                                                            |
| Framework      | [Echo v4](https://echo.labstack.com/)                              |
| ORM            | [GORM](https://gorm.io/) + PostgreSQL                             |
| Authentication | JWT (`golang-jwt/jwt`) + custom middleware                         |
| Validation     | [go-playground/validator](https://github.com/go-playground/validator) |
| API Docs       | [Swagger](https://github.com/swaggo/swag) (auto-generated)        |
| Hot Reload     | [Air](https://github.com/air-verse/air)                            |
| Logging        | [Logrus](https://github.com/sirupsen/logrus)                      |

### Frontend (`apps/platform`)

| Kategori       | Teknologi                                                          |
|----------------|--------------------------------------------------------------------|
| Language       | TypeScript 6.x                                                     |
| Framework      | React 19                                                           |
| Build Tool     | [Vite 8](https://vite.dev/)                                       |
| Routing        | [TanStack Router](https://tanstack.com/router) (file-based)       |
| Data Fetching  | [TanStack Query](https://tanstack.com/query) (React Query)        |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com/)                        |
| Icons          | [Lucide React](https://lucide.dev/)                                |
| Linter         | [Biome](https://biomejs.dev/)                                      |
| API Codegen    | [Orval](https://orval.dev/) (from Swagger → React Query hooks)    |
| Component Docs | [Storybook 11](https://storybook.js.org/)                          |
| Testing        | [Vitest 4](https://vitest.dev/) (Storybook browser tests) + Playwright Chromium |

### Monorepo Tooling

| Kategori         | Teknologi                                                          |
|------------------|--------------------------------------------------------------------|
| Package Manager  | [pnpm](https://pnpm.io/) (workspaces)                             |
| Build System     | [Nx](https://nx.dev/) (task orchestration & caching)               |
| Containerization | Docker Compose (PostgreSQL + API + Platform, dev & production-style)|
| CI               | GitHub Actions                                                    |

---

## Prerequisites

Pastikan tools berikut sudah terinstall:

- **Node.js** ≥ 22
- **pnpm** ≥ 12
- **Go** ≥ 1.25 (Air terbaru men-download Go 1.26 otomatis jika diperlukan)
- **PostgreSQL** ≥ 15 — atau gunakan Docker Compose
- **Git**
- **Docker** (opsional, untuk menjalankan stack via container)

---

## Getting Started

### 1. Clone & Install Dependencies

```bash
git clone <repository-url>
cd monorepo_gots_starterkit
pnpm install
```

Untuk menjalankan story test pertama kali, install browser Chromium:

```bash
pnpm --filter platform exec playwright install chromium
```

### 2. Setup Environment

Copy `.env.example` atau buat file `.env` di root project:

```env
# Backend (API) Configuration
PORT=8080
JWT_SECRET=supersecretkey
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=myapp_db
DB_PORT=5432
SSL_MODE=disable

# Frontend (Platform) Configuration
VITE_API_URL=http://localhost:8080/api
```

### 3. Setup Database

Buat database PostgreSQL:

```bash
createdb myapp_db
```

> Tabel akan otomatis di-migrate oleh GORM saat API pertama kali dijalankan (Auto-Migrate). Jika tabel `users` berasal dari skema lama (`name`, `password_hash`), `apps/api/config/migrate.go` akan menyelaraskan data dan kolomnya terlebih dahulu sebelum `AutoMigrate`.

### 4. Run Development

Jalankan **semua apps** sekaligus:

```bash
pnpm dev
```

> Script root mengatur `NX_SOCKET_DIR=/tmp/nx` (menghindari limit panjang socket Unix) dan `nx.json` menonaktifkan TUI Nx (menghindari crash TUI di terminal sempit).

Atau jalankan masing-masing secara terpisah:

```bash
# API saja (port 8080)
pnpm --filter api dev

# Platform saja (port 3000)
pnpm --filter platform dev

# Storybook (port 6006)
pnpm --filter platform storybook
```

### 5. Build Production

```bash
pnpm build
```

---

## Testing & Storybook

Platform memakai **Storybook 11 + Vitest browser mode (Playwright Chromium)**: setiap file `*.stories.tsx` sekaligus menjadi test.

```bash
# Dari apps/platform
pnpm test                 # story test di Chromium
pnpm check                # Biome lint + format check
pnpm exec tsc --noEmit   # typecheck
pnpm build-storybook      # build Storybook statis
```

Konvensi story (dipakai agent dan manusia):

- Setiap komponen UI punya `*.stories.tsx` di sebelahnya, satu story per state penting.
- Komponen berteks wajib punya story teks panjang memakai `src/mocks/long-text.ts` di lebar sempit, dengan `expectNoOverflow` dari `src/test/expect-no-overflow.ts`.
- Pelanggaran aksesibilitas (`@storybook/addon-a11y`) menggagalkan test — perbaiki komponennya, jangan mematikan aturan.

CI (`.github/workflows/ci.yml`) menjalankan install, `check`, `tsc --noEmit`, install Chromium, `test`, `build`, dan `build-storybook`.

---

## Workflow UI untuk Agent

Alur kerja UI yang dipakai di repo ini (mengacu pada workflow *UI for Agents*):

1. **Cari panduan dulu — Modern Web Guidance**
   Sebelum menulis atau mengubah UI, agent wajib mencari best practice lewat skill `.agents/skills/modern-web-guidance` (`npx -y modern-web-guidance@latest search "<query>"` lalu `retrieve`). Tujuannya agar tidak memakai pola web yang usang.
2. **Bangun & uji komponen terisolasi — Storybook**
   Setiap komponen UI punya `*.stories.tsx` (satu story per state penting, termasuk teks panjang + `expectNoOverflow`). Storybook 11 + Vitest browser test memeriksa tiap state dan pelanggaran aksesibilitas (`addon-a11y`), sehingga komponen teruji di luar halaman penuh.
3. **Verifikasi di browser asli — Chrome DevTools MCP**
   Setelah UI berubah, agent membuka halaman lewat Chrome DevTools MCP untuk memeriksa Console, Network, dan tampilan mobile, tanpa user harus menjadi "mata" agent.

Konfigurasi MCP:

- `.mcp.json` — untuk Claude Code.
- `.zed/settings.json` — untuk Zed (`context_servers.chrome-devtools`).
- Agent lain: daftarkan server `npx -y chrome-devtools-mcp@latest --no-usage-statistics` di konfigurasi MCP masing-masing.

Butuh Chrome terpasang dan (untuk Chrome DevTools MCP) akses jaringan saat `npx` pertama kali mengunduh paket.

---

## Docker

### Development (hot reload)

Menjalankan PostgreSQL, API (Air), dan Platform (Vite dev server) dengan source ter-mount dari host:

```bash
pnpm docker:dev
# atau
docker compose -f docker-compose.dev.yml up --build
```

Setelah jalan:

- Platform: http://localhost:3000 (hot reload)
- API: http://localhost:8080 (hot reload via Air)
- Swagger: http://localhost:8080/swagger/index.html
- PostgreSQL: `localhost:5433` (project `monorepo_gots_starterkit_dev`, volume terpisah)

Port dev bisa diubah lewat `DEV_PLATFORM_PORT`, `DEV_API_PORT`, dan `DOCKER_DB_PORT` jika bentrok dengan stack produksi atau service lokal.

Jika dependency berubah (`package.json`/`go.mod`), rebuild image dan reset volume module:

```bash
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.dev.yml up --build
```

### Production-style

```bash
pnpm docker:up
# atau
docker compose up --build
```

Platform disajikan sebagai file statis oleh nginx, API sebagai binary hasil build.

Perintah lain:

```bash
docker compose down                                                    # hentikan stack produksi
docker compose -f docker-compose.dev.yml down                          # hentikan stack dev
docker compose -f docker-compose.dev.yml down -v                       # dev: hapus volume (DB + module cache)
```

`VITE_API_URL` untuk platform dapat di-override lewat `.env` saat build/run. Port host database dapat diubah dengan `DOCKER_DB_PORT`.

Catatan stack dev (`docker-compose.dev.yml`):

- Memakai project Compose dan volume terpisah (`monorepo_gots_starterkit_dev`), jadi tidak mengganggu database stack produksi.
- Source host di-mount ke `/repo`; dependency disimpan di named volume.
- API hot reload memakai Air (`golang:1.26-alpine`), platform memakai Vite dev server (`--host 0.0.0.0`).

---

## Project Architecture

### Backend — Clean Architecture

```
apps/api/
├── main.go              ← Entry point, route registration, DI wiring
├── config/
│   ├── database.go      ← ENV loader, PostgreSQL/GORM connection (termasuk DB_PASSWORD)
│   └── migrate.go       ← Migrasi data skema users lama sebelum AutoMigrate
├── model/
│   ├── model.go         ← Base model (PrimaryKey, BaseModelTimeAt)
│   └── user.go          ← User entity (GORM model)
├── dto/
│   ├── user.go          ← Request/Response DTOs
│   ├── success_response.go
│   └── error_response.go
├── repository/
│   └── user_repository.go  ← Data access layer (GORM queries)
├── service/
│   └── user_service.go     ← Business logic layer
├── handler/
│   ├── user_handler.go     ← HTTP handler (controller)
│   └── error_handler.go    ← Custom error handler
├── middleware/
│   ├── auth.go             ← JWT authentication middleware
│   └── logrus_logger.go    ← Request logging middleware
├── utility/
│   └── validator.go        ← Custom request validator
├── docs/                   ← Auto-generated Swagger docs
├── seeders/                ← Database seeders
└── .air.toml               ← Air hot-reload config
```

**Alur request:**

```
Request → Middleware (CORS, Logging, JWT) → Handler → Service → Repository → Database
```

### Frontend — Feature-Based Architecture

```
apps/platform/src/
├── main.tsx                   ← App entry point
├── router.tsx                 ← TanStack Router setup
├── styles.css                 ← Global styles (Tailwind)
├── routeTree.gen.ts           ← Auto-generated route tree
├── routes/
│   ├── __root.tsx             ← Root layout
│   ├── login.tsx              ← Login page
│   ├── register.tsx           ← Register page
│   ├── _authenticated.tsx     ← Auth layout guard
│   └── _authenticated/
│       └── index.tsx          ← Dashboard (protected)
├── components/
│   ├── atoms/                 ← Atomic components
│   │   ├── Alert.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Label.tsx
│   └── molecules/             ← Composite components
│       ├── ConfirmDialog.tsx
│       ├── FormField.tsx
│       └── Toast.tsx
├── features/
│   ├── auth/
│   │   ├── AuthContext.tsx     ← Auth state management
│   │   └── components/        ← Auth-specific components
│   └── home/
│       └── components/        ← Home-specific components (mis. ProfileCard)
├── mocks/
│   └── long-text.ts           ← Teks panjang untuk story anti-overflow
├── test/
│   └── expect-no-overflow.ts  ← Helper assertion overflow di story
├── *.stories.tsx              ← Story + browser test di sebelah tiap komponen
└── api/
    ├── endpoints/             ← Auto-generated API hooks (Orval)
    ├── model/                 ← Auto-generated API types (Orval)
    └── mutator/
        └── custom-instance.ts ← Axios/fetch custom instance
```

```
apps/platform/.storybook/
├── main.ts             ← Konfigurasi Storybook
└── preview.ts          ← Decorator/preview + test add-on
```

---

## API Endpoints

| Method | Endpoint               | Auth | Deskripsi                    |
|--------|------------------------|------|------------------------------|
| POST   | `/api/users/register`  | ❌   | Register user baru           |
| POST   | `/api/users/login`     | ❌   | Login & dapatkan JWT token   |
| GET    | `/api/users`           | ✅   | Get current user profile     |

### Swagger Documentation

Setelah API berjalan, akses Swagger UI di:

```
http://localhost:8080/swagger/index.html
```

---

## Available Scripts

### Root (Monorepo)

| Command             | Deskripsi                                                    |
|---------------------|--------------------------------------------------------------|
| `pnpm dev`          | Jalankan semua apps dalam mode development                   |
| `pnpm build`        | Build semua apps untuk production                            |
| `pnpm docker:dev`   | Jalankan stack dev (DB + API + Platform) dengan hot reload   |
| `pnpm docker:up`    | Jalankan stack production-style di background                |
| `pnpm docker:down`  | Hentikan stack production-style                              |

### API (`apps/api`)

| Command                      | Deskripsi                              |
|------------------------------|----------------------------------------|
| `pnpm --filter api dev`     | Jalankan API dengan hot-reload (Air)   |
| `pnpm --filter api build`   | Build binary Go                        |

> API membaca `DB_PASSWORD` dari `.env`/environment dan menyertakannya pada DSN PostgreSQL.

### Platform (`apps/platform`)

| Command                            | Deskripsi                              |
|------------------------------------|----------------------------------------|
| `pnpm --filter platform dev`      | Jalankan frontend dev server (port 3000)|
| `pnpm --filter platform build`    | Build frontend untuk production        |
| `pnpm --filter platform lint`     | Jalankan Biome linter                  |
| `pnpm --filter platform format`   | Format kode dengan Biome               |
| `pnpm --filter platform storybook`| Storybook (port 6006)                  |
| `pnpm --filter platform build-storybook` | Build Storybook statis           |
| `pnpm --filter platform test`     | Story test di Chromium (jalankan `pnpm --filter platform exec playwright install chromium` sekali) |
| `pnpm --filter platform check`    | Biome check (lint + format)             |
| `pnpm --filter platform generate:api` | Generate API hooks dari Swagger    |

---

## API Code Generation (Orval)

Frontend menggunakan **Orval** untuk auto-generate React Query hooks dari Swagger spec:

```bash
# 1. Pastikan API sedang running (untuk generate swagger.json)
pnpm --filter api dev

# 2. Generate API hooks
pnpm --filter platform generate:api
```

Output akan di-generate ke:
- `src/api/endpoints/` — React Query hooks per tag
- `src/api/model/` — TypeScript types

---

## Environment Variables

| Variable         | App      | Deskripsi                          | Default               |
|------------------|----------|------------------------------------|-----------------------|
| `PORT`           | API      | Port API server                    | `8080`                |
| `JWT_SECRET`     | API      | Secret key untuk signing JWT       | —                     |
| `DB_HOST`        | API      | PostgreSQL host                    | `localhost`           |
| `DB_USER`        | API      | PostgreSQL user                    | `postgres`            |
| `DB_PASSWORD`    | API      | PostgreSQL password                | —                     |
| `DB_NAME`        | API      | PostgreSQL database name           | `myapp_db`            |
| `DB_PORT`        | API      | PostgreSQL port                    | `5432`                |
| `SSL_MODE`       | API      | PostgreSQL SSL mode                | `disable`             |
| `VITE_API_URL`   | Platform | Base URL API untuk frontend        | `http://localhost:8080/api` |

> File `.env` diletakkan di **root project** dan dibaca oleh kedua apps.

---

## Documentation

Dokumentasi pengembangan produk tersedia di direktori `docs/`:

```
docs/
├── README.md              ← Panduan alur dokumentasi & template
└── issue/
    └── README.md          ← Template penulisan issue
```

Lihat [docs/README.md](docs/README.md) untuk panduan lengkap workflow dokumentasi produk (PRD → UX Flow → UI Spec → ERD → API Contract).

Panduan lain:

- [AGENTS.md](AGENTS.md) — aturan dan perintah untuk coding agent.
- [apps/platform/README.md](apps/platform/README.md) — panduan khusus frontend (testing, Storybook, struktur).
- `.agents/skills/modern-web-guidance` — skill panduan best-practice web modern.
- `.mcp.json` — server Chrome DevTools MCP untuk inspeksi UI di browser.

---

## License

ISC
