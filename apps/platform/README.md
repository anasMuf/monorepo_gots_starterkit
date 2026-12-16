# Platform — React SPA

Frontend aplikasi: React 19 + TanStack Router (file-based) + TanStack Query + Tailwind CSS v4 + Vite 8. Dokumentasi komponen dan story test memakai Storybook 11 + Vitest 4 (browser mode, Playwright Chromium).

UI library dapat dipilih antara **Mantine 9** (default) dan **HeroUI 3** lewat env `UI_LIBRARY`, melalui adapter netral di `src/ui/`. Lihat [docs/ui-libraries.md](../../docs/ui-libraries.md).

## Menjalankan

Dari **root repo** (disarankan):

```bash
pnpm install
pnpm --filter platform dev:mantine   # http://localhost:3000
pnpm --filter platform dev:heroui    # http://localhost:3000
```

Atau dari direktori ini:

```bash
pnpm dev             # memakai UI_LIBRARY dari env/.env (default mantine)
UI_LIBRARY=heroui pnpm dev
```

API diharapkan berjalan di `http://localhost:8080` (atau atur `VITE_API_URL` di `.env` root; Vite memakai `envDir: "../../"`).

## Perintah

| Perintah | Deskripsi |
|---|---|
| `pnpm dev` | Vite dev server di port 3000 (UI library sesuai `UI_LIBRARY`) |
| `pnpm dev:mantine` / `dev:heroui` | Dev server dengan UI library terpilih |
| `pnpm build` | Build produksi ke `dist/` |
| `pnpm build:mantine` / `build:heroui` | Build produksi untuk UI library terpilih |
| `pnpm preview` | Preview hasil build |
| `pnpm check` | Biome check (lint + format) |
| `pnpm lint` / `pnpm format` | Biome lint / format saja |
| `pnpm exec tsc --noEmit` | Typecheck |
| `pnpm test` | Story test di Chromium untuk UI library aktif |
| `pnpm test:ui` | Story test untuk Mantine dan HeroUI sekaligus |
| `pnpm storybook` | Storybook dev di port 6006 |
| `pnpm storybook:mantine` / `storybook:heroui` | Storybook dengan UI library terpilih |
| `pnpm build-storybook` | Build Storybook statis ke `storybook-static/` |
| `pnpm build-storybook:mantine` / `build-storybook:heroui` | Build Storybook per UI library |
| `pnpm generate:api` | Generate ulang hook & tipe API dari Swagger (Orval) |

Sekali saja setelah install, unduh browser untuk story test:

```bash
pnpm exec playwright install chromium
```

## Struktur

```text
src/
├── main.tsx                   ← Entry point (dibungkus UiProvider + ToastProvider)
├── router.tsx                 ← TanStack Router setup
├── routeTree.gen.ts           ← Auto-generated (jangan diedit manual)
├── routes/                    ← File-based routes
├── ui/                        ← Adapter UI library
│   ├── types.ts               ← Kontrak props netral (Button, Input, Alert, dst.)
│   ├── mantine/               ← Implementasi Mantine resmi + provider + styles.css
│   ├── heroui/                ← Implementasi HeroUI resmi + styles.css
│   └── stories/               ← Story netral untuk kedua library
├── features/
│   ├── auth/                  ← AuthContext + komponen auth
│   └── home/                  ← DashboardView, ProfileCard (+ story)
├── api/
│   ├── endpoints/             ← Auto-generated Orval hooks
│   ├── model/                 ← Auto-generated Orval types
│   └── mutator/custom-instance.ts
├── mocks/long-text.ts         ← Teks panjang untuk story anti-overflow
└── test/expect-no-overflow.ts ← Assertion overflow untuk story
.storybook/
├── main.ts
└── preview.tsx                ← Decorator UiProvider, a11y, import @ui/styles.css
```

File hasil generate (`src/api/endpoints`, `src/api/model`, `src/routeTree.gen.ts`) **jangan diedit manual** — jalankan `pnpm generate:api` atau biarkan router plugin yang memperbarui route tree.

## UI Library (Mantine / HeroUI)

- Pilih lewat `UI_LIBRARY=mantine|heroui` (env atau `.env` root); default `mantine`.
- `vite.config.ts` memetakan alias `@ui` ke `src/ui/<pilihan>`, jadi hanya library terpilih yang masuk bundle.
- Fitur & story hanya import dari `@ui`. Jangan import `@mantine/*` atau `@heroui/*` langsung.
- Menambah komponen: update `src/ui/types.ts`, implementasikan di kedua adapter, export di kedua `index.ts`, tulis story netral di `src/ui/stories/`, lalu jalankan `pnpm test:ui`.
- Implementasi mengikuti API resmi: Mantine (`TextInput`, `PasswordInput`, `InputLabel`, `Alert`, `Modal`, `Notifications`) dan HeroUI (`Button`, `Input`, `InputGroup`, `Label`, `Alert`, `Modal`, `Toast`).
- Mantine: `createTheme` di `provider.tsx` + layer CSS di `styles.css`; HeroUI: `@import "tailwindcss"; @import "@heroui/styles";` + override token tema di `styles.css`.
- `@ui/styles.css` wajib di-import paling awal di `src/main.tsx` dan `.storybook/preview.tsx`. Ini menetapkan urutan layer (`theme, base, mantine, components, utilities`) sebelum CSS Mantine dimuat; jika tidak, reset Tailwind akan menimpa style Mantine.
- Komponen portal (dialog/toast HeroUI) dirender ke `document.body`; pada story gunakan `screen`/`within(document.body)`.

## Story & testing

- Story netral berada di `src/ui/stories/*.stories.tsx` (import dari `@ui`), satu story per state penting.
- Story netral harus lulus untuk kedua library (`pnpm test:ui`).
- Komponen yang menampilkan teks wajib punya story teks panjang memakai `src/mocks/long-text.ts` di lebar sempit, dengan `expectNoOverflow` dari `src/test/expect-no-overflow.ts`.
- Pelanggaran aksesibilitas dari `@storybook/addon-a11y` menggagalkan test. Perbaiki komponen/tema, jangan mematikan aturannya.
- Story test berjalan di Chromium headless via `@vitest/browser-playwright` dan `storybookTest` plugin (`vitest.config.ts`).

Contoh pola story:

```tsx
// src/ui/stories/MyComponent.stories.tsx
import { MyComponent } from "@ui";
import preview from "../../../.storybook/preview";
import { longText } from "../../mocks/long-text";
import { expectNoOverflow } from "../../test/expect-no-overflow";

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
pnpm docker:dev    # stack dev (UI library sesuai UI_LIBRARY, default mantine)
pnpm docker:dev:heroui
pnpm docker:up     # stack production-style: platform via nginx, api binary, db
```

Lihat [README root](../../README.md#docker) untuk detail port dan volume.
