# Panduan untuk Coding Agent

## Struktur

- `apps/api`: REST API Go (Echo, GORM, PostgreSQL). Alur: handler → service → repository.
- `apps/platform`: React SPA (TanStack Router + Query, Tailwind v4).
  - `src/components/{atoms,molecules}`: komponen UI bersama.
  - `src/features/<nama>`: kode per fitur.
  - `src/api/{endpoints,model}` dan `src/routeTree.gen.ts`: hasil generate, jangan diedit manual.

## Perintah (dari `apps/platform`)

- `pnpm check`: Biome (lint + format).
- `pnpm exec tsc --noEmit`: typecheck.
- `pnpm test`: story test di Chromium (sekali saja: `pnpm exec playwright install chromium`).
- `pnpm storybook`: Storybook di port 6006.
- `pnpm build`: build produksi.
- `pnpm generate:api`: generate ulang hook API dari Swagger.

## Stories

- Setiap komponen UI punya `*.stories.tsx` di sebelahnya, satu story per state penting.
- Komponen yang menampilkan teks wajib punya story teks panjang memakai
  `src/mocks/long-text.ts` (judul, label tombol, link) di lebar sempit, dengan
  `expectNoOverflow` dari `src/test/expect-no-overflow.ts`.
- Pelanggaran aksesibilitas menggagalkan test. Perbaiki komponennya, jangan matikan aturannya.

## Sebelum selesai

Jalankan `pnpm check`, `pnpm exec tsc --noEmit`, `pnpm test`, dan `pnpm build`.
