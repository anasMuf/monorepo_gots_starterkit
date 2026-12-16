# Panduan Memilih UI Library: Mantine vs HeroUI

Starter ini mendukung dua UI library sekaligus lewat **lapisan adapter netral** di `apps/platform/src/ui`. Aplikasi hanya membawa **satu** library per build, dipilih lewat env `UI_LIBRARY`.

Default: **Mantine** (dipakai jika `UI_LIBRARY` tidak di-set).

---

## Ringkasan Pilihan

| Aspek | Mantine 9 | HeroUI 3 |
|---|---|---|
| Gaya | CSS Mantine (CSS variables + CSS modules), tema sendiri | Tailwind CSS v4 + React Aria, tanpa CSS-in-JS runtime |
| Provider | Wajib `MantineProvider` | Tidak perlu provider |
| Aksesibilitas | Komponen siap pakai; sebagian warna default perlu dipergelap agar lolos AA | Berbasis React Aria, a11y kuat; warna default tombol perlu override kontras |
| Ikon/Toast | `@mantine/notifications` | `Toast.Provider` + `toast()` (portal ke `document.body`) |
| Ketergantungan Tailwind | Berdampingan (pakai `styles.layer.css` agar cascade aman) | Native Tailwind v4 (`@heroui/styles`) |
| Cocok untuk | Tim yang suka API props sederhana & komponen "batteries included" | Tim yang ingin Tailwind-first dan primitif aksesibel React Aria |

Keduanya kompatibel dengan React 19.2 dan Vite 8 di repo ini.

---

## Cara Memilih & Mengganti Library

Set `UI_LIBRARY` di `.env` root atau environment shell:

```env
UI_LIBRARY=mantine   # atau heroui
```

Script yang tersedia:

| Kebutuhan | Mantine | HeroUI |
|---|---|---|
| Dev platform | `pnpm --filter platform dev:mantine` | `pnpm --filter platform dev:heroui` |
| Dev semua apps (root) | `pnpm dev:mantine` | `pnpm dev:heroui` |
| Storybook | `pnpm --filter platform storybook:mantine` | `pnpm --filter platform storybook:heroui` |
| Test | `pnpm --filter platform test:mantine` | `pnpm --filter platform test:heroui` |
| Build | `pnpm --filter platform build:mantine` | `pnpm --filter platform build:heroui` |
| Build Storybook | `pnpm --filter platform build-storybook:mantine` | `pnpm --filter platform build-storybook:heroui` |
| Test keduanya | `pnpm --filter platform test:ui` | |
| Docker dev | `pnpm docker:dev:mantine` | `pnpm docker:dev:heroui` |
| Docker production | `UI_LIBRARY=heroui pnpm docker:up` | |

Tanpa suffix (`pnpm dev`, `pnpm test`, `pnpm build`, `pnpm storybook`) memakai `UI_LIBRARY` dari env/.env, atau default Mantine.

`vite.config.ts` membaca env tersebut dan memetakan alias `@ui` ke `src/ui/mantine` atau `src/ui/heroui`, sehingga library lain tidak ikut ter-bundle.

---

## Arsitektur Adapter

```text
apps/platform/src/ui/
├── types.ts              ← kontrak props netral untuk semua komponen
├── stories/              ← story netral (import `@ui`) untuk kedua library
├── mantine/
│   ├── index.ts          ← export semua komponen netral
│   ├── provider.tsx      ← MantineProvider + createTheme + layer CSS core/notifications
│   ├── styles.css        ← urutan layer + Tailwind + style global
│   ├── Button.tsx, Input.tsx, Label.tsx, Alert.tsx,
│   │   FormField.tsx, ConfirmDialog.tsx, Toast.tsx
└── heroui/
    ├── index.ts
    ├── provider.tsx      ← wrapper (HeroUI v3 tanpa provider)
    ├── styles.css        ← Tailwind + @heroui/styles + override token tema (`@layer theme`)
    ├── Button.tsx, Input.tsx, Label.tsx, Alert.tsx,
    │   FormField.tsx, ConfirmDialog.tsx, Toast.tsx
```

**Aturan wajib:**

1. Fitur, routes, dan story **hanya** import dari `@ui`. Jangan pernah import `@mantine/*` atau `@heroui/*` langsung di luar `src/ui/<library>`.
2. Kedua adapter harus mengekspor komponen dengan nama & props yang sama sesuai `src/ui/types.ts`.
3. Style global diimpor lewat `@ui/styles.css` (paling awal di `src/main.tsx` dan `.storybook/preview.tsx`), sehingga hanya CSS library terpilih yang dimuat.
4. `UiProvider` membungkus aplikasi di `main.tsx` dan story secara global di Storybook.
5. `@ui/styles.css` harus di-import sebagai import pertama di `main.tsx` dan `.storybook/preview.tsx`. File itu mendeklarasikan urutan layer `theme, base, mantine, components, utilities` sebelum CSS Mantine (`@layer mantine`) dimuat; tanpa ini reset Tailwind menimpa style komponen Mantine.

---

## Menambah / Mengubah Komponen

1. Tambahkan/ubah kontrak props di `src/ui/types.ts`.
2. Implementasikan di `src/ui/mantine/<Nama>.tsx` dan `src/ui/heroui/<Nama>.tsx`.
3. Export di kedua `index.ts`.
4. Story ditulis sekali di `src/ui/stories/` (import dari `@ui`), dijalankan untuk kedua library:
   ```bash
   pnpm --filter platform test:ui
   ```
5. Perhatikan hal khusus library:
   - **Portal** (dialog, toast HeroUI) dirender ke `document.body`, jadi query story pakai `screen`/`within(document.body)`, bukan hanya `canvas`. Contoh ada di `ConfirmDialog.stories.tsx` dan `Toast.stories.tsx`.
   - **Animasi**: `expectNoOverflow` sudah menunggu animasi selesai dan menoleransi overhang negatif (mis. tombol close HeroUI).
   - **A11y**: story test memakai `@storybook/addon-a11y` dengan `test: "error"`. Jangan matikan aturan; perbaiki tema/wrapper.

### Catatan tema agar lolos a11y (mengikuti dokumentasi resmi)

- **Mantine** (`src/ui/mantine/provider.tsx`): memakai `createTheme` + `DEFAULT_THEME.colors`; `primaryShade: 8` dan shade 9 untuk green/red/yellow serta gray-6 (`--mantine-color-dimmed`) dipergelap agar teks varian `light` dan tombol primary memenuhi kontras AA. Style asli Mantine tetap dipakai (tidak ada reset CSS custom).
- **HeroUI** (`src/ui/heroui/styles.css`): override token tema resmi di `@layer theme { :root { ... } }` untuk `--accent` dan `--danger` agar tombol primary/danger lolos AA.
- **Urutan layer Mantine + Tailwind**: `src/ui/mantine/styles.css` mendeklarasikan `@layer theme, base, mantine, components, utilities;` sebelum Tailwind; file ini wajib di-import paling awal agar preflight Tailwind tidak menimpa komponen Mantine.

---

## Workflow UI untuk Agent

Alur yang sama berlaku untuk kedua library:

1. **Modern Web Guidance** — cari panduan primitive/behavior/a11y sebelum menulis atau mengganti komponen (`npx -y modern-web-guidance@latest search "<query>"` lalu `retrieve`).
2. **Storybook** — buat story netral di `src/ui/stories/`; jalankan `test:ui` agar kedua adapter teruji (state penting, teks panjang + `expectNoOverflow`, a11y).
3. **Chrome DevTools MCP** — setelah perubahan, buka halaman nyata (port 3000) untuk cek Console, Network, dan tampilan mobile. Konfigurasi ada di `.mcp.json` (Claude Code) dan `.zed/settings.json` (Zed).

CI (`.github/workflows/ci.yml`) menjalankan matrix `mantine` dan `heroui`: `check`, `tsc --noEmit`, story test Chromium, `build`, dan `build-storybook`.

---

## Troubleshooting

| Gejala | Penyebab & solusi |
|---|---|
| Error `UI_LIBRARY harus "mantine" atau "heroui"` | Nilai env typo. Set `mantine` atau `heroui`. |
| Story test gagal a11y kotras | Warna default library; perbaiki di file `styles.css` adapter atau `styles` prop, jangan matikan addon-a11y. |
| Elemen toast/dialog tidak ditemukan di story | Komponen memakai portal ke `document.body`; query dengan `screen`/`within`. |
| Style Tailwind bentrok dengan Mantine / tombol & input tampak tanpa style | Pastikan `@ui/styles.css` diimport paling awal di `src/main.tsx` dan `.storybook/preview.tsx`, dan Mantine memakai `@mantine/core/styles.layer.css` (sudah di `src/ui/mantine/provider.tsx`). |
| Ganti library di Docker dev tidak berubah | Build ulang/recreate container platform: `pnpm docker:dev:heroui` (atau `UI_LIBRARY=heroui docker compose -f docker-compose.dev.yml up -d --build platform`). |
| Dependency baru tidak ter-resolve di container dev | Container platform dev menjalankan `pnpm install` saat start; rebuild platform: `docker compose -f docker-compose.dev.yml up -d --build platform`. Jika store/volume korup, reset volume module + DB dev: `docker compose -f docker-compose.dev.yml down -v` lalu up lagi. |

---

## Perbandingan Cepat untuk Memilih

- Pilih **Mantine** jika ingin komponen lengkap dengan API props sederhana, tema terpusat, dan tidak keberatan dengan CSS library sendiri.
- Pilih **HeroUI** jika ingin tetap Tailwind-first, tanpa provider, dan mengutamakan perilaku aksesibel dari React Aria.

Kedua pilihan dapat dicoba kapan saja dengan mengganti `UI_LIBRARY`; kode fitur tidak perlu diubah.
