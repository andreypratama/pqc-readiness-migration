# PQC Central Frontend

Frontend asesmen migrasi Post-Quantum Cryptography berbasis `Vue 3 + Vite` untuk menggantikan alur pengisian `XLSM` menjadi web yang lebih nyaman digunakan, mudah didemokan, dan siap dipublikasikan ke GitHub Pages maupun dijalankan lokal dengan `docker compose`.

## Ringkasan

Aplikasi ini berfokus pada tahap frontend dari proses bisnis asesmen:

- `K1` Identitas responden dan organisasi
- `K2.1` Profil organisasi
- `K2.2` Organisasi pemasok
- `K2.3` Tim migrasi
- `K3.1` Inventaris sistem
- `K3.2` SBOM
- `K3.3` CBOM
- `K4` Risiko kuantum per sistem
- `K5` Model maturitas
- `Review & Data` untuk export, import, reset, dan demo data

Semua data disimpan di browser lokal melalui `localStorage`, sehingga aplikasi sudah bisa berfungsi penuh untuk demo frontend tanpa backend.

## Demo Scope

Frontend demo ini mencakup:

- dashboard asesmen
- workspace pengisian `K1` sampai `K5`
- inventaris sistem, `SBOM`, dan `CBOM`
- risiko kuantum per sistem
- review data, export, import, dan reset draft
- panduan ringkas untuk mendampingi pengisian

Demo ini sengaja tetap frontend-only. Belum ada autentikasi, upload file, persistence server, workflow approval, maupun sinkronisasi backend.

## Fitur Utama

- SPA modern dengan `Vue 3`, `Vue Router`, dan `Pinia`
- Penyimpanan draft otomatis di browser lokal
- `Export JSON` dan `Import JSON`
- `Demo data` untuk kebutuhan presentasi cepat
- Progress asesmen per tahap
- Layout responsif untuk desktop dan mobile
- Siap deploy ke GitHub Pages

## Teknologi

- `Vue 3`
- `Vite`
- `Pinia`
- `Vue Router`
- `Vitest`

## Struktur Project

```text
.
├── .github/workflows/deploy.yml
├── draft-desain-awal/
├── source-document/
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── stores/
│   ├── utils/
│   ├── App.vue
│   ├── main.js
│   ├── router.js
│   └── styles.css
├── tests/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Local Development

### 1. Prasyarat

Pastikan environment memiliki:

- `Node.js` versi `20+`
- `npm` versi terbaru

Cek versi:

```bash
node --version
npm --version
```

### Install dependency

```bash
npm install
```

### Jalankan test dan build dasar

```bash
npm test
npm run build
```

### Jalankan mode development

```bash
npm run dev
```

Setelah itu buka URL yang ditampilkan Vite, biasanya:

```text
http://localhost:5173
```

### Build production

```bash
npm run build
```

Output build akan dibuat di folder:

```text
dist/
```

### Preview hasil build

```bash
npm run preview
```

## Docker Compose Demo

Untuk menjalankan demo production lokal dengan satu perintah:

```bash
docker compose up --build
```

Setelah container aktif, buka:

[http://localhost:8080](http://localhost:8080)

Mode ini cocok untuk:

- demo internal
- uji cepat environment statis
- presentasi tanpa perlu menjalankan Vite dev server

### Menjalankan di background

```bash
docker compose up --build -d
```

### Jika port `8080` sedang dipakai

Secara default container memakai port `8080`. Jika port itu bentrok dengan aplikasi lain, jalankan dengan port lain, misalnya `8081`:

```bash
APP_PORT=8081 docker compose up --build
```

Lalu buka:

[http://localhost:8081](http://localhost:8081)

### Melihat log

```bash
docker compose logs -f
```

### Menghentikan container

```bash
docker compose down
```

## Cara Kerja Penyimpanan Data

Data tersimpan otomatis di browser menggunakan `localStorage`.

Karakteristiknya:

- Data hanya tersimpan di browser dan device yang sama
- Data tidak dikirim ke server
- Data akan tetap ada saat halaman direfresh
- Data bisa hilang jika user membersihkan storage browser
- Untuk pemindahan data antar device, gunakan `Export JSON` lalu `Import JSON`

Catatan untuk mode Docker:

- data tetap tersimpan di browser, bukan di container
- restart container tidak menghapus draft selama browser/local storage belum dibersihkan

## Alur Demo yang Disarankan

Untuk demo cepat:

1. Buka `Dashboard`
2. Klik `Isi data contoh`
3. Periksa halaman `K3`, `K4`, dan `K5`
4. Buka `Review & Data`
5. Gunakan `Export JSON` bila ingin menyimpan snapshot demo

## GitHub Pages

Project ini sudah disiapkan untuk GitHub Pages menggunakan GitHub Actions.

### Deploy otomatis dengan GitHub Actions

File workflow sudah tersedia di:

```text
.github/workflows/deploy.yml
```

Langkahnya:

1. Push project ke repository GitHub
2. Pastikan branch utama bernama `main`
3. Buka repository di GitHub
4. Masuk ke `Settings > Pages`
5. Pada bagian `Build and deployment`, pilih `Source: GitHub Actions`
6. Push ke branch `main`
7. GitHub Actions akan build dan deploy otomatis

Setelah berhasil, GitHub Pages akan menyediakan URL production dari repository tersebut.

### Deploy manual

Kalau ingin deploy manual ke hosting statis:

```bash
npm install
npm run build
```

Lalu upload isi folder `dist/` ke hosting statis pilihan Anda.

## Catatan GitHub Pages

Project ini memakai `hash router`, jadi route akan berbentuk seperti:

```text
https://username.github.io/repository/#/k1
```

Pendekatan ini dipilih agar:

- aman untuk GitHub Pages
- tidak memerlukan konfigurasi rewrite tambahan
- refresh halaman tidak menghasilkan error `404`

## Struktur Project

```text
.
├── .github/workflows/deploy.yml
├── docker/nginx/default.conf
├── draft-desain-awal/
├── source-document/
├── src/
├── tests/
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Workflow Pengembangan yang Disarankan

Untuk melanjutkan project setelah frontend demo ini:

1. Stabilkan struktur data frontend
2. Finalisasi seluruh validasi field wajib
3. Selaraskan formula K4 dan hasil rekomendasi dengan workbook resmi
4. Definisikan kontrak API antara Vue dan backend Go
5. Ganti `localStorage` dengan persistence server setelah backend siap

## Keterbatasan Saat Ini

- Belum ada autentikasi
- Belum ada backend database
- Belum ada multi-user collaboration
- Belum ada audit trail server-side
- Formula risiko masih disederhanakan untuk kebutuhan frontend demo
- Panduan di dalam aplikasi masih berupa ringkasan, bukan seluruh isi PDF teknis

## Rekomendasi Lanjutan

Hal yang sangat layak ditambahkan berikutnya:

- validasi wajib per tahap
- status `draft`, `complete`, `needs review`
- halaman ringkasan hasil yang siap print
- lampiran bukti dukung per pertanyaan
- sinkronisasi ke backend Go
- role pengguna seperti admin, assessor, reviewer

## Sumber Referensi

Dokumen sumber yang menjadi dasar UI ini:

- `source-document/Tools_Penilaian_Kesiapan_Migrasi_PQC_v1.1_edit IIV.xlsm`
- `source-document/Petunjuk Teknis Penggunaan Instrumen_ rev.pdf`
- `draft-desain-awal/PQC_Central_Prototype_with_Panduan/`

## Script yang Tersedia

```bash
npm run dev
npm test
npm run build
npm run preview
```

## Status Saat Ini

Frontend ini sudah siap untuk:

- dijalankan lokal
- dipakai demo internal
- dipublish ke GitHub Pages
- menjadi dasar integrasi backend Golang pada tahap berikutnya
