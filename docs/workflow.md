# Workflow Development & Deploy

Panduan alur kerja Git, PR, dan deploy untuk repo ini.

## Ringkasan Branch

| Branch | Environment | Fungsi |
|---|---|---|
| `main` | Production | Kode stabil yang sudah rilis. Hanya menerima PR dari `develop` atau `hotfix/*`. |
| `develop` | Staging | Integrasi semua fitur/perbaikan yang sudah lolos PR. Sumber perubahan untuk rilis berikutnya. |
| `feat/<slug>` | Lokal | Fitur baru. Branch dari `develop`, PR ke `develop`. |
| `fix/<slug>` | Lokal | Perbaikan bug non-darurat. Branch dari `develop`, PR ke `develop`. |
| `chore/<slug>`, `docs/<slug>`, `refactor/<slug>`, `test/<slug>` | Lokal | Perubahan non-fitur. Branch dari `develop`, PR ke `develop`. |
| `hotfix/<slug>` | Lokal | Perbaikan darurat di production. Branch dari `main`, PR ke `main`, lalu disinkronkan ke `develop`. |

### Penamaan branch

- Huruf kecil, pisahkan dengan tanda hubung (`kebab-case`).
- Prefix mengikuti jenis pekerjaan: `feat/`, `fix/`, `chore/`, `docs/`, `refactor/`, `test/`, `hotfix/`.
- Contoh: `feat/ui-mantine-heroui`, `fix/login-validation`, `docs/workflow-guide`, `hotfix/jwt-expired`.

## Hirarki PR

```
feat/<slug>   fix/<slug>   chore/<slug>   docs/<slug>   refactor/<slug>
        │
        └── PR ──▶ develop (staging) ── PR rilis ──▶ main (production)
```

Aturan:

- Semua pekerjaan fitur/perbaikan masuk ke `develop` lewat PR. Jangan push langsung ke `develop` atau `main`.
- `main` hanya menerima PR promosi rilis dari `develop`, atau `hotfix/*` untuk keadaan darurat production.
- Satu PR = satu tujuan/scope. Pisahkan perubahan yang tidak saling bergantung agar review dan rollback mudah.
- PR wajib melewati CI sebelum di-merge (lihat [Quality Gate](#quality-gate)).

## Alur Development

### 1. Ambil `develop` terbaru

```sh
git checkout develop
git pull --ff-only origin develop
```

### 2. Buat branch pengerjaan

Dari `develop`, buat branch sesuai jenis pekerjaan:

```sh
git checkout -b feat/<slug>
```

### 3. Kerjakan perubahan & validasi

Sebelum meminta commit, jalankan validasi dari `apps/platform`:

```sh
pnpm check
pnpm exec tsc --noEmit
pnpm test:ui
pnpm build:mantine
pnpm build:heroui
```

Jika mengubah Docker, verifikasi `docker compose config` dan build/up stack terkait.

### 4. Commit

Format commit mengikuti Conventional Commits:

```
<type>(<scope>): <ringkasan imperatif, huruf kecil>
```

| Type | Penggunaan |
|---|---|
| `feat` | Fitur baru |
| `fix` | Perbaikan bug |
| `docs` | Dokumentasi |
| `refactor` | Restrukturisasi kode tanpa mengubah perilaku |
| `test` | Penambahan/perbaikan test |
| `chore` | Perubahan tooling, dependency, konfigurasi |
| `ci` | Perubahan pipeline CI/CD |

Contoh: `feat(platform): adapter UI HeroUI`, `fix(api): validasi email saat register`.

### 5. Push & buka PR ke `develop`

**Commit dan push menunggu instruksi user.** Jangan commit atau push atas inisiatif sendiri. Saat user meminta push:

```sh
git push -u origin feat/<slug>
gh pr create --base develop --head feat/<slug> \
  --title "feat(scope): ringkasan" \
  --body "## Perubahan
- ...

## Verifikasi
- [ ] pnpm check
- [ ] pnpm exec tsc --noEmit
- [ ] pnpm test:ui
- [ ] pnpm build:mantine & build:heroui"
```

- Base PR selalu `develop` (kecuali `hotfix/*` ke `main`).
- Jangan merge PR sendiri tanpa persetujuan user.
- Setelah PR di-merge ke `develop`, perubahan otomatis masuk staging.

## Alur Release (`develop` → `main`)

1. Pastikan semua perubahan di `develop` sudah teruji di staging.
2. Buat PR promosi rilis: `develop` → `main`, jelaskan daftar perubahan.
3. Tunggu CI hijau dan approval, lalu merge.
4. Beri tag rilis di `main` (setelah instruksi user):

```sh
git checkout main
git pull --ff-only origin main
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

5. Deploy production dari `main` (lihat [Deploy](#deploy)).

## Alur Hotfix

Perbaikan darurat production yang tidak bisa menunggu rilis `develop`:

```sh
git checkout main
git pull --ff-only origin main
git checkout -b hotfix/<slug>
```

1. Perbaiki, validasi, commit, lalu push dan buka PR ke `main`.
2. Setelah merge dan deploy production, sinkronkan perbaikan ke `develop` (merge `main` ke `develop` atau PR `main` → `develop`) agar tidak hilang di rilis berikutnya.

## Quality Gate

`.github/workflows/ci.yml` berjalan pada push ke `main`/`develop` dan semua PR. CI menjalankan matriks UI library (`mantine`, `heroui`):

- `pnpm check` (Biome)
- `pnpm exec tsc --noEmit`
- `pnpm test` (story test Chromium, Playwright + axe a11y)
- `pnpm build`
- `pnpm build-storybook`

PR hanya boleh di-merge jika seluruh job hijau.

## Deploy

Repo ini memakai Docker Compose production-style (`docker-compose.yml`): PostgreSQL, API Go (binary hasil build), dan platform React statis via nginx. `UI_LIBRARY` (`mantine` | `heroui`) dan `VITE_API_URL` ditentukan saat build image platform. CI adalah quality gate; deploy dijalankan di server target (manual atau pipeline CD terpisah bila ditambahkan).

> Jangan commit `.env` atau secret. Semua kredensial (`DB_*`, `JWT_SECRET`) disimpan di `.env` server atau environment runner.

### Staging (branch `develop`)

Setiap merge ke `develop` adalah kandidat rilis ke staging.

1. Di server staging, checkout `develop` dan ambil perubahan terbaru:
   ```sh
   git checkout develop
   git pull --ff-only origin develop
   ```
2. Pastikan `.env` staging terisi: `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `VITE_API_URL` (URL API staging), `UI_LIBRARY`.
3. Build dan jalankan stack:
   ```sh
   docker compose -f docker-compose.yml up --build -d
   ```
4. Verifikasi:
   - `docker compose ps` — semua service sehat.
   - `docker compose logs -f api` — tidak ada error migrasi/startup.
   - Platform: `http://<host-staging>:3000`
   - API/Swagger: `http://<host-staging>:8080/swagger/index.html`
5. Lakukan QA/smoke test di staging sebelum membuka PR rilis ke `main`.

### Production (branch `main`)

Hanya deploy dari `main` yang sudah di-tag rilis.

1. Backup database production sebelum deploy:
   ```sh
   docker compose exec db pg_dump -U "$DB_USER" "$DB_NAME" > "backup-$(date +%F-%H%M).sql"
   ```
2. Di server production, checkout `main` pada tag rilis:
   ```sh
   git fetch --tags
   git checkout main
   git pull --ff-only origin main
   git checkout v1.0.0
   ```
3. Pastikan `.env` production berisi secret asli (bukan default compose) dan `VITE_API_URL` domain production.
4. Build dan jalankan stack:
   ```sh
   docker compose -f docker-compose.yml up --build -d
   ```
   Migrasi database berjalan otomatis saat API start (`MigrateLegacyUsers` lalu `AutoMigrate`). Pantau `docker compose logs -f api`.
5. Smoke test halaman login/register/dashboard dan endpoint API utama.

### Rollback

- **Cepat:** checkout tag stabil sebelumnya di server lalu `docker compose -f docker-compose.yml up --build -d`.
- **Lewat Git:** buat branch `hotfix/<slug>` atau revert commit di `main` lewat PR `develop` → `main`.

## Setup Awal Branch `develop` (sekali saja)

Jika remote belum memiliki branch `develop`:

```sh
git checkout -b develop main
git push -u origin develop
```

Lalu atur branch protection di GitHub:

- `main`: wajib PR + CI hijau; hanya `develop` dan `hotfix/*` yang boleh merge.
- `develop`: wajib PR + CI hijau; jangan izinkan push langsung.
