# Leadership Style Knowledge Hub

**Understand Your Style. Adapt Your Leadership. Empower Your Team.**

Platform publikasi edukasi dan knowledge-sharing mengenai enam gaya kepemimpinan Daniel Goleman (*Six Leadership Styles*) untuk mendukung program **Leadership Training** di PT Elang Mahkota Teknologi (EMTEK).

## Fitur Utama

- **Homepage (`/`)**: Hero editorial, artikel pengantar kerangka Daniel Goleman, pencarian dan filter topik artikel, enam kartu gaya kepemimpinan, serta perspektif *Adaptive Leadership*.
- **Enam Artikel Gaya Kepemimpinan (`/leadership-styles/[slug]`)**: Halaman terpisah untuk `coercive`, `authoritative`, `affiliative`, `democratic`, `pacesetting`, dan `coaching` dengan 12 bagian pembahasan lengkap, *Table of Contents*, indikator progres membaca, *pull quotes*, studi kasus korporat ilustratif, dan artikel terkait.
- **Halaman Perbandingan (`/leadership-styles/comparison`)**: Pembanding berdampingan 2–3 gaya dan tabel matriks komparatif 7 dimensi yang responsif.
- **Editorial Insights (`/insights`)**: Empat esai mendalam mengenai kepemimpinan adaptif, penyesuaian situasional, *self-awareness*, dan dinamika iklim tim.

## Teknologi

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Icons**: Lucide React
- **Fonts**: Fraunces, Plus Jakarta Sans, JetBrains Mono (Google Fonts)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Untuk memverifikasi TypeScript dan production build:

```bash
npm run lint
npm run build
```

## Panduan Deployment ke Vercel

1. Export atau download seluruh source code proyek ini.
2. Simpan proyek ke dalam repository GitHub Anda.
3. Masuk ke dashboard [Vercel](https://vercel.com) dan pilih **Add New Project**, lalu hubungkan repository GitHub tersebut.
4. Pastikan **Framework Preset** terpilih sebagai **Next.js** (otomatis terdeteksi dari `package.json`).
5. Tidak ada environment variable khusus yang wajib dikonfigurasi untuk menjalankan fungsi utama website.
6. Klik **Deploy** dan pastikan seluruh halaman (`/`, `/leadership-styles/coercive` hingga `/coaching`, `/leadership-styles/comparison`, dan `/insights`) dapat diakses melalui domain Vercel Anda.

## Landasan Referensi

- Daniel Goleman (2000), *Leadership That Gets Results*, Harvard Business Review — https://hbr.org/2000/03/leadership-that-gets-results
- BINUS University (2017), *6 Leadership Style* — https://sis.binus.ac.id/2017/05/05/6-leadership-style/
- BINUS University (2019), *6 Managerial Leadership Styles* — https://sis.binus.ac.id/2019/02/12/6-managerial-leadership-styles/
