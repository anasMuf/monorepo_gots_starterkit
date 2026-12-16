# Platform — React SPA

Frontend aplikasi: React 19 + TanStack Router (file-based) + TanStack Query + Tailwind CSS v4 + Vite 8. Dokumentasi komponen dan story test memakai Storybook 11 + Vitest 4 (browser mode, Playwright Chromium).

## Menjalankan

Dari **root repo** (disarankan):

```bash
pnpm install
pnpm --filter platform dev      # http://localhost:3000
```

Atau dari direktori ini:

```bash
pnpm dev
```

API diharapkan berjalan di `http://localhost:8080` (atau atur `VITE_API_URL` di `.env` root; Vite memakai `envDir: "../../"`).

## Perintah

| Perintah | Deskripsi |
|---|---|
| `pnpm dev` | Vite dev server di port 3000 |
| `pnpm build` | Build produksi ke `dist/` |
| `pnpm preview` | Preview hasil build |
| `pnpm check` | Biome check (lint + format) |
| `pnpm lint` / `pnpm format` | Biome lint / format saja |
| `pnpm exec tsc --noEmit` | Typecheck |
| `pnpm test` | Story test di Chromium (semua `*.stories.tsx`) |
| `pnpm storybook` | Storybook dev di port 6006 |
| `pnpm build-storybook` | Build Storybook statis ke `storybook-static/` |
| `pnpm generate:api` | Generate ulang hook & tipe API dari Swagger (Orval) |

Sekali saja setelah install, unduh browser untuk story test:

```bash
pnpm exec playwright install chromium
```

## Struktur

```text
src/
├── main.tsx                   ← Entry point
├── router.tsx                 ← TanStack Router setup
├── routeTree.gen.ts           ← Auto-generated (jangan diedit manual)
├── routes/                    ← File-based routes
├── components/
│   ├── atoms/                 ← Komponen dasar + *.stories.tsx
│   └── molecules/             ← Komponen gabungan + *.stories.tsx
├── features/
│   ├── auth/                  ← AuthContext + komponen auth
│   └── home/                  ← DashboardView, ProfileCard (+ story)
├── api/
│   ├── endpoints/             ← Auto-generated Orval hooks
│   ├── model/                 ← Auto-generated Orval types
│   └── mutator/custom-instance.ts
├── mocks/long-text.ts         ← Teks panjang untuk story anti-overflow
├── test/expect-no-overflow.ts ← Assertion overflow untuk story
└── styles.css                 ← Tailwind entry
.storybook/
├── main.ts
└── preview.ts
```

File hasil generate (`src/api/endpoints`, `src/api/model`, `src/routeTree.gen.ts`) **jangan diedit manual** — jalankan `pnpm generate:api` atau biarkan router plugin yang memperbarui route tree.

## Story & testing

- Setiap komponen UI punya `*.stories.tsx` di sebelahnya, satu story per state penting.
- Komponen yang menampilkan teks wajib punya story teks panjang memakai `src/mocks/long-text.ts` di lebar sempit, dengan `expectNoOverflow` dari `src/test/expect-no-overflow.ts`.
- Pelanggaran aksesibilitas dari `@storybook/addon-a11y` menggagalkan test. Perbaiki komponennya, jangan mematikan aturannya.
- Story test berjalan di Chromium headless via `@vitest/browser-playwright` dan `storybookTest` plugin (`vitest.config.ts`).

Contoh pola story:

```tsx
import preview from "../../../../.storybook/preview";
import { longText } from "../../../mocks/long-text";
import { expectNoOverflow } from "../../../test/expect-no-overflow";
import { MyComponent } from "./MyComponent";

const meta = preview.meta({ component: MyComponent });

export const Default = meta.story();
export const LongContent = meta.story({
  args: { title: longText.title },
  play: ({ canvasElement }) => expectNoOverflow(canvasElement),
});
```

## Generate API client (Orval)

1. Jalankan API: `pnpm --filter api dev` (dari root).
2. Generate: `pnpm generate:api` (dari `apps/platform`).

Hasilnya masuk ke `src/api/endpoints/` dan `src/api/model/`.

## Docker

Dari root repo:

```bash
pnpm docker:dev    # stack dev: platform (Vite), api (Air), db — hot reload
pnpm docker:up     # stack production-style: platform via nginx, api binary, db
```

Lihat [README root](../../README.md#docker) untuk detail port dan volume.
