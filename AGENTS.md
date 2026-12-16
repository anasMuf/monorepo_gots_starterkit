# Panduan untuk Coding Agent

## Struktur

- `apps/api`: REST API Go (Echo, GORM, PostgreSQL). Alur: handler → service → repository.
  - `config/database.go`: koneksi PostgreSQL (termasuk `DB_PASSWORD` pada DSN).
  - `config/migrate.go`: migrasi data tabel `users` skema lama sebelum `AutoMigrate`.
- `apps/platform`: React SPA (TanStack Router + Query, Tailwind v4).
  - `src/ui/{mantine,heroui}`: adapter UI library resmi Mantine/HeroUI; dipilih via `UI_LIBRARY` (default `mantine`). Kontrak bersama di `src/ui/types.ts`.
  - `src/ui/stories`: story netral (import dari `@ui`) untuk kedua library.
  - `src/features/<nama>`: kode per fitur.
  - `src/api/{endpoints,model}` dan `src/routeTree.gen.ts`: hasil generate, jangan diedit manual.
- `docker-compose.yml`: stack production-style (DB + API + platform via nginx).
- `docker-compose.dev.yml`: stack development (hot reload Air + Vite, source di-mount).

## Perintah

Dari root repo:

- `pnpm dev`: jalankan API + platform via Nx (script sudah mengatur `NX_SOCKET_DIR=/tmp/nx`; TUI Nx dinonaktifkan di `nx.json`).
- `pnpm dev:mantine` / `pnpm dev:heroui`: jalankan semua apps dengan UI library terpilih.
- `pnpm build`: build semua apps.
- `pnpm docker:dev`: stack dev dengan hot reload (port default 3000/8080/5433, bisa di-override lewat `DEV_PLATFORM_PORT`, `DEV_API_PORT`, `DOCKER_DB_PORT`). UI library: `UI_LIBRARY` atau `pnpm docker:dev:mantine` / `docker:dev:heroui`.
- `pnpm docker:up` / `pnpm docker:down`: jalankan/hentikan stack production-style.
- `pnpm --filter api dev` / `pnpm --filter api build`: API saja.

Dari `apps/platform`:

- `pnpm check`: Biome (lint + format).
- `pnpm exec tsc --noEmit`: typecheck.
- `pnpm test`: story test di Chromium untuk UI library sesuai `UI_LIBRARY` (sekali saja: `pnpm exec playwright install chromium`).
- `pnpm test:ui`: story test untuk Mantine dan HeroUI sekaligus.
- `pnpm storybook`: Storybook di port 6006 (`storybook:mantine` / `storybook:heroui`).
- `pnpm build`: build produksi.
- `pnpm build-storybook`: build Storybook statis.
- `pnpm generate:api`: generate ulang hook API dari Swagger.

## UI Library

- Jangan import `@mantine/*` atau `@heroui/*` langsung dari fitur/story; selalu lewat `@ui`.
- Komponen baru ditambahkan ke kedua adapter (`src/ui/mantine` dan `src/ui/heroui`) dengan props sesuai `src/ui/types.ts`, lalu di-export di kedua `index.ts`.
- CSS global diimpor dari `@ui/styles.css` paling awal di `src/main.tsx` dan `.storybook/preview.tsx`; `UiProvider` membungkus app dan story.
- Ikuti API resmi library: Mantine (`TextInput`, `PasswordInput`, `InputLabel`, `Alert`, `Modal`, `Notifications`) dan HeroUI (`Button`, `Input`, `InputGroup`, `Label`, `Alert`, `Modal`, `Toast`).
- Detail & troubleshooting: `docs/ui-libraries.md`.

## Stories

- Story netral berada di `src/ui/stories/*.stories.tsx` (import dari `@ui`), satu story per state penting.
- Story netral harus lulus untuk kedua library (`pnpm test:ui`).
- Komponen yang menampilkan teks wajib punya story teks panjang memakai
  `src/mocks/long-text.ts` (judul, label tombol, link) di lebar sempit, dengan
  `expectNoOverflow` dari `src/test/expect-no-overflow.ts`.
- Komponen portal (dialog/toast HeroUI) dirender ke `document.body`; query pakai `screen` / `within(document.body)`.
- Pelanggaran aksesibilitas menggagalkan test. Perbaiki tema/komponennya, jangan matikan aturannya.

## Alat bantu UI

- **Modern Web Guidance** (`.agents/skills/modern-web-guidance`): cari panduannya sebelum
  menulis atau mengubah UI.
- **Chrome DevTools MCP** (`.mcp.json` untuk Claude Code, `.zed/settings.json` untuk Zed): setelah mengubah UI, buka halamannya
  (`pnpm dev`, port 3000) dan periksa Console, Network, serta tampilan mobile.
  Butuh Chrome terpasang. Agent lain: daftarkan server yang sama
  (`npx -y chrome-devtools-mcp@latest --no-usage-statistics`) di konfigurasi MCP-nya.

## Git & Workflow

- Branch `main` = production, `develop` = staging. Kerjakan perubahan di branch
  sesuai jenisnya dari `develop`: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`,
  `docs/<slug>`, `refactor/<slug>`, `test/<slug>`; `hotfix/<slug>` dari `main`.
- Jangan commit atau push tanpa instruksi eksplisit dari user.
- Saat diminta push: push branch pengerjaan lalu buka PR ke `develop`
  (`gh pr create --base develop`). Jangan push/merge langsung ke `develop` atau `main`.
- Hirarki PR: branch pengerjaan → `develop` → `main`. PR `develop` → `main` hanya
  untuk rilis yang sudah lolos staging; `main` hanya menerima `develop` atau `hotfix/*`.
- Panduan lengkap (alur commit, PR, staging/production deploy, rollback): `docs/workflow.md`.

## Docker & CI

- Stage `dev` ada di kedua Dockerfile (`apps/api/Dockerfile`, `apps/platform/Dockerfile`); target default tetap stage runtime produksi.
- Jangan menaruh secret di image/compose; pakai `.env` atau environment.
- `.github/workflows/ci.yml` menjalankan `check`, `tsc --noEmit`, Chromium story test, `build`, dan `build-storybook` (pnpm 12, Node 22).

## Sebelum selesai

Jalankan `pnpm check`, `pnpm exec tsc --noEmit`, `pnpm test:ui`, dan `pnpm build:mantine` / `pnpm build:heroui`
(dari `apps/platform`). Jika mengubah Docker, verifikasi `docker compose config`
dan build/up stack terkait.
