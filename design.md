# design.md — LMS Design System (v0.3.1)

Ringkasan dari file Figma **Design System LMS Sekolah**
(`https://www.figma.com/design/7Lb7HkC6OVytGhusu3TCxZ/Design-System-LMS-Sekolah`).
Dibaca langsung dari Figma pada 9 Des 2026: variabel, text style, effect style, semua halaman komponen, Layout & Pola, Playground, Testing, dan Changelog.

Pakai dokumen ini sebagai acuan saat slicing supaya hasil kode sama dengan desain.

---

## 0. Aturan paling penting

1. **Sumber kebenaran = nilai token dan komponen di Figma**, bukan teks penjelasan di halaman dokumentasi. Beberapa teks di Figma masih sisa v0.2 (lihat bagian 13).
2. **Komponen hanya memakai token semantic** (`--color-bg-*`, `--color-text-*`, `--space-*`), bukan primitive (`--color-neutral-500`) dan bukan hex langsung.
3. **Mobile-first, lebar acuan 360px**, dan selalu dicek juga di **320px**. Tinggi layar acuan 800px.
4. **Arah visual v0.3: profesional.** Abu dingin, aksen biru, garis 1px untuk kedalaman. Tidak ada bayangan, kecuali sheet dan modal. Tidak ada tepi bawah tebal, gradien, atau animasi berat.
5. **Target sentuh minimal 48px**, dengan jarak antar target minimal 8px.
6. **Warna tidak boleh jadi satu-satunya penanda.** Status selalu disertai ikon atau teks, dan angka selalu ditulis.
7. Layar hanya disusun dari komponen design system ini. Jangan membuat gaya baru sendiri.

---

## 1. Warna

### 1.1 Primitive (nilai mentah, jangan dipakai langsung di komponen)

Skala 50 paling terang, 900 paling gelap.

| Palet | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 |
|---|---|---|---|---|---|---|---|---|---|---|
| neutral (abu dingin) | `#F7F8FA` | `#EFF1F4` | `#E2E5EA` | `#CBD0D8` | `#9AA1AD` | `#6B7280` | `#4B5563` | `#374151` | `#1F2937` | `#111827` |
| primary (biru tinta) | `#EEF1FF` | `#DDE3FF` | `#BCC7FF` | `#93A3FB` | `#6B7CF3` | `#4A5AE8` | `#3443D6` | `#2A35B0` | `#232D8A` | `#1C2466` |
| info | `#F0F9FF` | `#E0F2FE` | `#BAE6FD` | `#7DD3FC` | `#38BDF8` | `#0EA5E9` | `#0284C7` | `#0369A1` | `#075985` | `#0C4A6E` |
| success | `#F0FDF4` | `#DCFCE7` | `#BBF7D0` | `#86EFAC` | `#4ADE80` | `#22C55E` | `#16A34A` | `#15803D` | `#166534` | `#14532D` |
| warning | `#FFFBEB` | `#FEF3C7` | `#FDE68A` | `#FCD34D` | `#FBBF24` | `#F59E0B` | `#D97706` | `#B45309` | `#92400E` | `#78350F` |
| danger | `#FEF2F2` | `#FEE2E2` | `#FECACA` | `#FCA5A5` | `#F87171` | `#EF4444` | `#DC2626` | `#B91C1C` | `#991B1B` | `#7F1D1D` |

- `white` = `#FFFFFF`
- accent (kuning stabilo, sekarang **hanya untuk status peringatan**): 50 `#FFFCEB`, 100 `#FFF6C2`, 300 `#FFEC80`, 400 `#FFE45C`, 700 `#8A6A00`

### 1.2 Semantic (ini yang dipakai komponen)

**Latar (bg)**

| Token | Alias | Hex | Dipakai untuk |
|---|---|---|---|
| `bg/page` | neutral/50 | `#F7F8FA` | Latar halaman, app bar |
| `bg/surface` | white | `#FFFFFF` | Kartu, input, sheet, layar login |
| `bg/subtle` | neutral/100 | `#EFF1F4` | Latar sekunder, skeleton, state ditekan elemen netral |
| `bg/primary` | primary/600 | `#3443D6` | Tombol utama, kartu featured |
| `bg/primary-pressed` | primary/800 | `#232D8A` | Tombol utama ditekan |
| `bg/primary-subtle` | primary/50 | `#EEF1FF` | Tombol sekunder/tersier ditekan, sorotan ringan |
| `bg/disabled` | neutral/200 | `#E2E5EA` | Elemen nonaktif |
| `bg/accent` | primary/50 | `#EEF1FF` | Penanda hari ini, pil nav aktif, avatar inisial (aksen = **biru muda**) |
| `bg/accent-subtle` | neutral/50 | `#F7F8FA` | Latar lembut aksen (zona upload) |
| `bg/inverse` | neutral/900 | `#111827` | Snackbar, tooltip, chip terpilih |
| `bg/danger` | danger/600 | `#DC2626` | Tombol bahaya |
| `bg/danger-pressed` | danger/800 | `#991B1B` | Tombol bahaya ditekan |

**Teks (text)**

| Token | Alias | Hex | Dipakai untuk |
|---|---|---|---|
| `text/default` | neutral/900 | `#111827` | Teks utama |
| `text/secondary` | neutral/600 | `#4B5563` | Meta, caption, placeholder (AA di surface) |
| `text/primary` | primary/700 | `#2A35B0` | Tautan, tombol sekunder/tersier |
| `text/on-primary` | white | `#FFFFFF` | Teks di atas `bg/primary` dan `bg/danger` |
| `text/on-accent` | primary/700 | `#2A35B0` | Teks/ikon di atas `bg/accent` |
| `text/inverse` | white | `#FFFFFF` | Teks di atas `bg/inverse` |
| `text/disabled` | neutral/400 | `#9AA1AD` | Teks nonaktif (jangan untuk info penting) |
| `text/danger` | danger/700 | `#B91C1C` | Pesan error |

**Garis (border)**

| Token | Alias | Hex | Dipakai untuk |
|---|---|---|---|
| `border/default` | neutral/200 | `#E2E5EA` | Garis kartu, pemisah list |
| `border/edge` | neutral/200 | `#E2E5EA` | Garis tombol sekunder, input, chip, Task Card |
| `border/strong` | neutral/500 | `#6B7280` | Kotak checkbox, titik carousel (kontras 3:1) |
| `border/focus` | primary/600 | `#3443D6` | Garis input saat fokus (2px) |
| `border/danger` | danger/600 | `#DC2626` | Garis input/kartu saat error |
| `border/primary` | primary/600 | `#3443D6` | Garis tombol sekunder (cadangan) |
| `border/primary-edge` | primary/600 | `#3443D6` | (cadangan) |
| `border/danger-edge` | danger/600 | `#DC2626` | (cadangan) |
| `border/accent` | primary/300 | `#93A3FB` | Garis putus-putus zona upload, badge outline accent |
| `progress/track` | neutral/200 | `#E2E5EA` | Jalur progress bar, cincin nilai |

**Status.** Setiap status punya tiga peran: `bg` untuk latar lembut, `fg` untuk teks/ikon di atas bg (lolos AA), dan `solid` untuk badge solid, titik, dan isi progress.

| Status | bg | fg | solid |
|---|---|---|---|
| neutral | `#EFF1F4` | `#1F2937` | `#374151` |
| info | `#E0F2FE` | `#075985` | `#0369A1` |
| success | `#DCFCE7` | `#166534` | `#15803D` |
| warning | `#FEF3C7` | `#92400E` | `#B45309` |
| danger | `#FEE2E2` | `#991B1B` | `#B91C1C` |

**Chart**

| Token | Hex | Arti |
|---|---|---|
| `chart/self` | `#3443D6` | Data milik pengguna ("Kamu") |
| `chart/compare` | `#CBD0D8` | Pembanding (rata-rata kelas) |
| `chart/grid` | `#E2E5EA` | Garis bantu |

### 1.3 Warna mata pelajaran (8 warna)

Dipakai di Subject Tile dan titik mapel. Warna selalu dipasangkan dengan ikon dan nama mapel. Pemetaan mapel ke warna diatur per sekolah lewat konfigurasi, **jangan di-hard-code**. Tabel di bawah hanya contoh dari Figma.

| Warna | bg (100) | fg (700) | Contoh mapel | Ikon contoh |
|---|---|---|---|---|
| biru | `#DCEBFF` | `#1D4E9E` | Matematika | calculator |
| hijau | `#DDF4E4` | `#1F6B3A` | Biologi | leaf |
| oranye | `#FFE7D4` | `#9A4510` | Kimia | flask-conical |
| merah | `#FFE0E3` | `#A3253A` | Bahasa | languages |
| ungu | `#EDE3FF` | `#5B2DA8` | Fisika | atom |
| toska | `#D5F3F0` | `#11655E` | Geografi | globe |
| kuning | `#FFF1C7` | `#7A5600` | Seni | palette |
| coklat | `#F1E6DC` | `#6E4A2E` | Sejarah | landmark |

Ikon mapel lain yang tersedia: `dumbbell` (olahraga) dan `code` (informatika).

### 1.4 Tema per sekolah

Untuk mengganti tema, cukup ubah alias semantic ke primitive lain, misalnya `bg/primary` → palet lain. Nama komponen dan struktur tidak berubah. Dark mode belum ada.

---

## 2. Tipografi

- **Satu keluarga huruf: DM Sans**, 4 bobot: Regular 400, Medium 500, SemiBold 600, Bold 700.
- Ukuran tetap (tanpa skala fluid) supaya hasilnya sama di semua HP.
- Nama gaya = `peran/ukuran`.

| Gaya | Bobot | Ukuran / line-height | Letter-spacing | Pemakaian |
|---|---|---|---|---|
| `display/lg` | Bold | 32 / 40 | -1.5% | Angka besar (tablet/desktop), angka di Score Ring lg |
| `display/md` | Bold | 28 / 36 | -1.5% | Angka utama di halaman detail |
| `display/sm` | Bold | 24 / 32 | -1% | Angka kartu statistik, judul login, tanggal di Date Tile |
| `heading/h1` | SemiBold | 22 / 28 | -1% | Judul halaman besar (jarang di HP) |
| `heading/h2` | SemiBold | 20 / 28 | -0.5% | Judul halaman detail, judul sheet, judul Task Card Featured |
| `heading/h3` | SemiBold | 18 / 24 | -0.5% | Judul kartu sorotan, judul sheet |
| `heading/h4` | SemiBold | 16 / 22 | -0.25% | Judul section, **judul app bar**, nama mapel |
| `body/lg` | Regular | 16 / 24 | 0 | Teks isi utama, **isi input** |
| `body/lg-strong` | SemiBold | 16 / 24 | 0 | Judul kartu/list item, **label tombol 48** |
| `body/md` | Regular | 14 / 20 | 0 | Deskripsi kartu, teks ringkas |
| `body/md-strong` | SemiBold | 14 / 20 | 0 | Penekanan, label nav aktif, callout |
| `body/sm` | Regular | 12 / 16 | 0 | Catatan kaki, info sinkron |
| `label/lg` | SemiBold | 16 / 24 | 0 | Tombol besar |
| `label/md` | SemiBold | 14 / 20 | 0 | Tombol kecil, chip, tab, badge, label input |
| `label/sm` | SemiBold | 12 / 16 | 0.25% | Badge kecil, label nav ringkas |
| `label/xs` | Bold | 12 / 16 | 0.5% | Angka counter, bulan di Date Tile ("DES"), inisial avatar |
| `caption/md` | Medium | 14 / 20 | 0 | Meta: mapel · guru · jam, teks bantuan input |
| `caption/sm` | Medium | 12 / 16 | 0 | Sumbu chart, legenda, timestamp |

**Aturan pakai**
- Di HP: judul app bar memakai `heading/h4`, judul section `heading/h4`, judul halaman detail `heading/h2`, judul login `display/sm`.
- `display/*` hanya untuk angka dan sapaan.
- Ukuran 12px hanya untuk meta (catatan kaki, badge kecil, sumbu chart, counter). Kalimat yang harus dibaca tetap 14 atau 16.
- Isi input selalu 16px supaya Android tidak zoom otomatis.
- Kontras: teks default sekitar 16:1 di latar halaman, teks sekunder minimal 4.5:1.

---

## 3. Spacing, ukuran, radius, elevasi

### 3.1 Spacing primitive (kelipatan 4)

| Token | px | rem |
|---|---|---|
| `spacing/1` | 4 | 0.25 |
| `spacing/2` | 8 | 0.5 |
| `spacing/3` | 12 | 0.75 |
| `spacing/4` | 16 | 1 |
| `spacing/5` | 20 | 1.25 |
| `spacing/6` | 24 | 1.5 |
| `spacing/8` | 32 | 2 |
| `spacing/10` | 40 | 2.5 |
| `spacing/12` | 48 | 3 |
| `spacing/16` | 64 | 4 |

### 3.2 Spacing semantic

| Token | Nilai | Pemakaian |
|---|---|---|
| `space/page-x` | 16 | Padding kiri-kanan halaman |
| `space/section` | 24 | Jarak antar section |
| `space/card-padding` | 16 | Padding kartu |
| `space/stack-xs` | 4 | Jarak sangat rapat |
| `space/stack-sm` | 8 | Jarak vertikal rapat |
| `space/stack-md` | 12 | Jarak vertikal sedang |
| `space/stack-lg` | 16 | Jarak vertikal longgar |
| `space/inline` | 8 | Jarak ikon–teks |
| `space/control-x` | 16 | Padding horizontal tombol/input |
| `space/badge-x` | 8 | Padding horizontal badge |

> Catatan: layar di Playground memakai jarak antar section **28px** dan header section ke isinya **12px**. Ikuti angka layar (bagian 10) saat slicing layar tersebut.

### 3.3 Ukuran

| Token | px | Catatan |
|---|---|---|
| `size/touch` | 48 | Target sentuh minimum |
| `size/button` | 48 | Tinggi tombol |
| `size/button-sm` | 40 | Tombol kecil (area sentuh tetap 48 lewat jarak) |
| `size/input` | 48 | Tinggi input |
| `size/list-item` | 56 | Tinggi minimum list item |
| `size/appbar` | 56 | Token. **Komponen App Bar di Figma setinggi 64**, ikuti 64 |
| `size/bottomnav` | 56 | Token. **Komponen Bottom Nav total 84** (padding 4/8 + item 70 + garis), ikuti komponen |
| `size/badge` | 24 | Tinggi badge |
| `size/progress` | 8 | Tebal progress bar |
| `size/icon-sm` / `md` / `lg` | 20 / 24 / 32 | Ikon |
| `size/avatar-sm` / `md` / `lg` | 32 / 40 / 56 | Avatar |

### 3.4 Radius

| Token | px | Pemakaian |
|---|---|---|
| `radius/md` | 6 | Badge kecil, Button Small, tile sm, segmen aktif |
| `radius/lg` | 8 | Tombol, input, banner, snackbar, callout, Subject Tile md/lg |
| `radius/xl` | 12 | Kartu, List Group, zona upload |
| `radius/2xl` | 16 | Sheet, modal, Task Card Featured |
| `radius/full` | 999 | Pil: badge, chip, search, avatar, progress |

### 3.5 Elevasi

Kedalaman dibuat dengan **garis 1px, bukan bayangan**.

| Level | Cara | Contoh |
|---|---|---|
| 0 · datar | Tanpa garis | Latar halaman, isi list |
| 1 · garis | Garis 1px `border/default` atau `border/edge` | Input, list, tile |
| 2 · kartu | Latar `bg/surface` + garis 1px | Kartu, tombol sekunder |
| 3 · warna | Latar berwarna `bg/primary` | Tombol utama, kartu featured |
| Sheet / modal | Effect style `elevation/2`: `0 4px 12px rgba(15, 23, 41, 0.10)` | Bottom sheet, modal |

---

## 4. Ikon

- **48 ikon outline Lucide** (lisensi ISC), grid 24px, **stroke 1.75**, ujung membulat (dalam file ada 56 komponen ikon).
- Ukuran 20, 24, atau 32 (di badge 14, di meta kartu 16).
- Warna ikon mengikuti token teks (`currentColor`).
- Ikon yang bisa ditekan selalu dibungkus area sentuh 48×48 dan diberi `aria-label`.

| Kategori | Ikon |
|---|---|
| Navigasi & aksi | house, book-open, file-text, bell, user, settings, arrow-left, chevron-right, chevron-down, ellipsis-vertical, search, sliders-horizontal, x, plus, check, pencil, log-out, chart-column, circle-user, eye, eye-off, trending-up, trending-down, map-pin |
| Tugas & konten | clock, calendar, calendar-clock, upload, cloud-upload, paperclip, image, camera, send, trash-2, message-circle, star, award, trophy, flame |
| Status & feedback | info, circle-check, circle-alert, triangle-alert, wifi-off, rotate-cw, loader-circle |
| Mata pelajaran | calculator, atom, flask-conical, leaf, globe, languages, landmark, palette, dumbbell, code |

---

## 5. Ilustrasi

- Ilustrasi spot 160×160 (skala 120/160/200) untuk empty state, error, dan momen berhasil.
- Gaya: garis tinta 2px, maksimal 4 warna, datar tanpa gradien/bayangan/tekstur, SVG di bawah 10 KB. Objeknya benda sekolah (buku, pensil, pesawat kertas, kaca pembesar), tanpa karakter manusia.
- Palet ilustrasi: kertas `#F0EEE9`, putih `#FFFFFF`, biru tinta `#3443D6`, stabilo `#FFE45C`, tinta `#1C1B18`, biru muda `#DDE3FF`.
- Komponen yang ada: `illustration/semua-beres`, `illustration/offline`, `illustration/tidak-ditemukan`.
- Draf (belum jadi komponen): onboarding-tenggat, onboarding-progres, onboarding-materi, selamat-datang, tugas-terkirim, nilai-bagus, belum-ada-materi, server-bermasalah, ganti-akun.
- ⚠️ Catatan v0.3: ilustrasi masih gaya lama (v0.2) dan akan disesuaikan.

---

## 6. Komponen — kontrol

Format: `tinggi · padding (atas/kanan/bawah/kiri) · gap · radius`.

### 6.1 Button (48)

- 48 tinggi · padding 0/20 · gap 8 · radius 8 · label `body/lg-strong` (16/24 SemiBold). Ikon kiri/kanan 20 (opsional).
- Satu tombol primary per layar. Di layar 320 dan di Action Bar, tombol dibuat lebar penuh.

| kind | default | pressed | disabled |
|---|---|---|---|
| primary | bg `bg/primary`, teks `text/on-primary` | bg `bg/primary-pressed` | bg `bg/disabled`, teks `text/disabled` |
| secondary | bg `bg/surface` + garis dalam 1px `border/edge`, teks `text/primary` | bg `bg/primary-subtle` | bg `bg/disabled`, tanpa garis, teks `text/disabled` |
| tertiary | transparan, teks `text/primary` | bg `bg/primary-subtle` | teks `text/disabled` |
| danger | bg `bg/danger`, teks `text/on-primary` | bg `bg/danger-pressed` | bg `bg/disabled`, teks `text/disabled` |

- **pressed**: warna lebih gelap dan isi turun 2px (`padding-top: 2px`).
- **focus**: cincin dua lapis, celah putih 2px lalu garis tinta 2px:
  `box-shadow: 0 0 0 2px var(--color-bg-surface), 0 0 0 4px var(--color-text-default);`
- **loading**: ikon `loader-circle` di kiri dan label "Mengirim…". Animasinya ringan atau statis.

**Button Small (40)**: padding 0/14 · gap 8 · radius 6 · label `label/md` (14 SemiBold). Warna sama seperti Button. Beri jarak minimal 8px supaya area sentuh tetap 48.

**Icon Button (48×48)**: radius 8, ikon 24. Ada kind primary, secondary, dan tertiary (tertiary dipakai di app bar). Wajib `aria-label`.

### 6.2 Input

Struktur umum (Text Field, Select, Password, Text Area) disusun vertikal dengan gap 8:
1. **Label**: `label/md`, `text/default`
2. **Field**: tinggi 48 · padding 0/14 · gap 10 · radius 8 · bg `bg/surface` · garis 1px `border/edge` · isi `body/lg`
3. **Bantuan**: `caption/md`, `text/secondary`, gap 6 dengan ikon. Total tinggi komponen 104.

| state | Field | Teks |
|---|---|---|
| default | garis 1px `border/edge` | placeholder `text/secondary` |
| focus | garis **2px** `border/focus` | — |
| filled | garis 1px `border/edge` | isi `text/default` |
| error | garis **2px** `border/danger` | bantuan `text/danger` + ikon `circle-alert` 16. Kalimat menjelaskan cara memperbaiki ("Judul wajib diisi.") |
| disabled | bg `bg/disabled`, garis 1px `border/default` | label, isi, dan bantuan `text/disabled` |

- **Text Area**: field 120 tinggi, padding 12/14. Hitungan karakter di kanan bawah ("0/500"), draf tersimpan otomatis.
- **Search Field**: pil (radius 999), 48 tinggi, padding 0/14, gap 10, ikon `search` 20 di kiri.
  - default: bg `bg/subtle` tanpa garis
  - focus: bg `bg/surface` + 2px `border/focus`
  - filled: bg `bg/surface` + 1px `border/edge` + tombol hapus `x` di kanan
- **Select**: seperti Text Field dengan `chevron-down` 20 di kanan. Saat dibuka, field memakai 2px `border/focus` dan **opsi tampil di bottom sheet**, bukan dropdown kecil.
- **Password Field**: field padding 0/4/0/14. Tombol mata 44×44 di dalam field (`eye-off` saat sandi tersembunyi, `eye` saat tampil). State: default, focus, filled, tampil, error, disabled.
- **Checkbox**: kotak 20×20 radius 5, baris setinggi 48, gap 12, label `body/lg` (label bisa diketuk).
  - unchecked: bg `bg/surface` + garis 1.5px `border/strong`
  - unchecked disabled: bg `bg/disabled` + garis `border/default`
  - checked: bg `bg/primary` + ikon `check` 14 `text/on-primary`
  - checked disabled: bg `bg/disabled` + ikon `check` `text/disabled`
- **File Upload** (inti alur kumpul tugas):
  - **empty**: zona padding 24/16, gap 8, radius 12, bg `bg/accent-subtle`, garis 1px putus-putus (6,4) `border/accent`. Isinya kotak ikon 48 (radius 16, bg `bg/accent`, ikon `cloud-upload` 24), teks "Ketuk untuk pilih file atau foto" (`body/lg-strong`), dan "PDF, DOCX, JPG, PNG · maks 10 MB" (`caption/md` secondary).
  - **uploading**: baris file padding 12, gap 12, radius 8, bg surface, garis 1px `border/edge`. Isinya tile 40 (radius 6) + ikon `file-text` 24, nama file `label/md`, bar 6px (radius 3, track + isi `bg/primary`), meta "1,2 MB dari 2 MB · 60%", dan tombol batal `x` (area 48).
  - **uploaded**: meta "2 MB · Terunggah", tombol `trash-2`.
  - **error**: garis `border/danger`, tile `status/danger/bg`, pesan `text/danger`, tombol `rotate-cw`.
  - Satu file per baris. Ulangi baris untuk banyak file.

### 6.3 Chip, Tabs, Segmented

- **Chip** (filter): tinggi 40 (area sentuh 48 lewat jarak 8) · padding 0/14/0/12 · gap 6 · pil · `label/md`. Diletakkan di baris geser horizontal. Jumlah opsional memakai Counter.
  - default: bg surface + 1px `border/edge`, teks `text/default`
  - pressed: bg `bg/subtle` + turun 2px
  - selected: bg `bg/inverse`, teks `text/inverse`, ikon `check` 16
  - disabled: bg `bg/disabled`
  - tipe mapel: titik 10px warna `subject/*/fg` di kiri
- **Tab Item underline**: tinggi 48, padding 0/16, `label/md`.
  - active: teks `text/primary`, garis bawah **3px** `bg/primary`
  - inactive: teks `text/secondary`, garis bawah 1px `border/default`
  - pressed: bg `bg/subtle`
  - **Tabs** = 3 tab selebar layar (360), contoh: Aktif / Selesai / Terlambat.
- **Segmented** (2 opsi, contoh: Minggu ini / Bulan ini, Nilai / Kehadiran): wadah 48 tinggi, padding 4, gap 4, radius 8, bg `bg/subtle`.
  - Opsi aktif: 40 tinggi, radius 6, bg surface + 1px `border/edge`, `label/md` `text/default`
  - Opsi tidak aktif: bg `bg/subtle`, `text/secondary`

### 6.4 Badge & Counter

- **Badge**: pil 24 tinggi · padding 0/10/0/8 · gap 4 · `label/md` · ikon 14. Selalu ada ikon supaya status tidak hanya dibedakan warna.

| style | latar | teks/ikon | garis |
|---|---|---|---|
| subtle (default di kartu) | `status/<role>/bg` | `status/<role>/fg` | — |
| solid (penekanan) | `status/<role>/solid` | `text/inverse` | — |
| outline (di atas latar berwarna) | `bg/surface` | `status/<role>/fg` | 1px `status/<role>/fg` |

Role `accent` memakai bg `bg/accent`, teks `text/on-accent`, dan garis outline `border/accent`.

| role | ikon |
|---|---|
| neutral | clock |
| info | check |
| success | circle-check |
| warning | calendar-clock |
| danger | circle-alert |
| accent | flame |

**Pemetaan status tugas** (wajib konsisten di layar siswa, guru, dan orang tua):

| Status tugas | Label badge | Role |
|---|---|---|
| belum | Belum dikumpulkan | neutral |
| dikumpulkan | Dikumpulkan | info |
| dinilai | Dinilai | success |
| tenggat-dekat | Tenggat dekat | warning |
| terlambat | Terlambat | danger |
| prioritas | Prioritas | accent |

- **Counter**: cincin putih 2px (`bg/surface`) memisahkan counter dari ikon di bawahnya.
  - dot: 10×10
  - angka: tinggi 20, padding 0/6, `label/xs`, teks `text/inverse`. Isinya 1–99; lebih dari 99 ditulis "99+".
  - tone: danger (`bg/danger`), primary (`bg/primary`), neutral (`bg/inverse`).

### 6.5 Avatar & Subject Tile

- **Avatar**: bulat dengan cincin 2px `bg/surface`. Ukuran sm 32, md 40, lg 56.
  - inisial: bg `bg/accent`, 2 huruf `label/xs` `text/on-accent` (di app bar memakai `body/md-strong`)
  - foto: bg `bg/subtle` dengan placeholder ikon `user`, lalu diganti gambar
- **Subject Tile**: kotak warna mapel dengan ikon. Latar `subject/<warna>/bg`, ikon `subject/<warna>/fg`.
  - sm 40 (radius 6): list padat
  - md 48 (radius 8): default
  - lg 56 (radius 8): header mapel

### 6.6 Progress

- **Progress Bar**: track 8px pil `progress/track`, isi radius 4. Header berisi judul `label/md` dan hitungan `caption/md` secondary, gap 8 ke bar. Lebar mengikuti wadah.
  - empty: "0%"
  - progress: isi `bg/primary`, "60%"
  - loading: segmen statis tanpa animasi berat, "Memuat…"
  - error: isi `status/danger/solid`, ikon `circle-alert` 16, "Gagal" `text/danger`
  - done: isi penuh `status/success/solid`, ikon `circle-check` 16, "Selesai" `status/success/fg`
- **Score Ring** (cincin nilai):
  - md 64 (tebal cincin sekitar 6px, angka `heading/h2`) dipakai di kartu
  - lg 104 (tebal sekitar 8px, angka `display/lg` + "/100" `caption/md`) dipakai di halaman detail
  - Track `progress/track`. Busur mulai dari atas, searah jarum jam, sepanjang nilai/100.
  - Tone mengikuti KKM sekolah: success (≥ KKM+10), warning (sekitar KKM), danger (< KKM), neutral (belum dinilai, tanpa busur, angka "–"). Warna busur `status/<tone>/solid`.
- **Steps** (alur kumpul tugas 4 langkah): header berisi nama langkah `label/md` dan "Langkah 2 dari 4" `caption/md` secondary, gap 10. Segmen 8px radius 4 gap 4: selesai `status/success/solid`, aktif `bg/primary`, sisanya `progress/track`. Nama langkah selalu tertulis.

---

## 7. Komponen — konten

### 7.1 List Item & List Group

- **List Item**: tinggi minimal 56 · padding 12/8/12/16 · gap 14 · bg surface · garis bawah 1px `border/default`. Saat ditekan bg `bg/subtle`.
  - Leading: Subject Tile, atau Avatar untuk pengumuman guru
  - Judul: `body/lg-strong`
  - Subjudul: `caption/md` secondary
  - Baris 3: deskripsi 2 baris (untuk pengumuman)
  - Trailing: meta `caption/md` `text/primary` (mis. "2 baru") + `chevron-right`
- **List Group**: kumpulan List Item dalam satu kartu, radius 12, garis 1px `border/default`, bg surface, isi terpotong rapi (overflow hidden).

### 7.2 Task Card (inti beranda siswa)

Dibaca dari kiri ke kanan: **kapan** (Date Tile), **apa** (mapel dan judul), lalu **status**.

- **Date Tile** (sobekan kalender): bulan "DES" `label/xs` (opacity 80%) dan tanggal `display/sm`.
  - md 56×64 radius 8 di kartu, sm 44×48 radius 6 di baris compact
  - Tone: neutral `bg/subtle` (masih lama), warning (tenggat dekat), danger (terlambat), info (dikumpulkan), success (dinilai), accent `bg/accent`
- **Task Card**: lebar Fill (contoh 328) · padding 16/16/14/16 · gap 14 · radius 12 · bg surface · garis 1px `border/edge`.
  - **Atas** (gap 12): Date Tile md, lalu Info (gap 4):
    - baris mapel: titik 8px `subject/*/fg` + "Matematika · Bu Rina" `caption/md` secondary
    - judul `body/lg-strong`, maksimal 2 baris
    - meta: `clock` 16 + "23.59" · `paperclip` 16 + "2 lampiran" (`caption/md` secondary)
  - **Perforasi**: garis putus-putus 1.5px (4,4) `border/edge`
  - **Footer** (gap 8, boleh wrap di 320): Badge status di kiri, info waktu di kanan (`label/md`)

| state | Date Tile | Badge | Kanan |
|---|---|---|---|
| belum | neutral | neutral "Belum dikumpulkan" | "Sisa 3 hari" `text/secondary` |
| tenggat-dekat | warning | warning | `flame` + "Sisa 5 jam" `status/warning/fg` |
| terlambat | danger | danger | "Lewat 2 hari" `text/danger` |
| dikumpulkan | info | info | — |
| dinilai | success | success | nilai "88" `display/sm` `status/success/fg` + "/100" |

  - memuat: Skeleton task-card statis
  - gagal: garis `border/danger`. Isinya ikon bulat 40 (`status/danger/bg` + `circle-alert` 20), "Tugas gagal dimuat" (`body/lg-strong`), kalimat bantuan (`caption/md`), dan Button Small secondary "Coba lagi" lebar penuh
  - Tombol "Kumpulkan" opsional
- **Task Card Featured**: hanya **satu per layar**, di atas daftar, untuk tugas paling mendesak.
  - 328 lebar · padding 20 · gap 14 · radius 16 · bg `bg/primary` (atau `bg/danger` jika terlambat)
  - Eyebrow pil: padding 6/12/6/10, bg `bg/accent`, `flame` 16 + "Tenggat 5 jam lagi" `label/md` `text/on-accent`
  - Mapel `caption/md` inverse 80%, judul `heading/h2` `text/inverse`
  - Hitung mundur: kotak padding 6/10 radius 10 bg `bg/primary-pressed`, angka `display/sm` + satuan "jam"/"menit" `caption/md` 85%
  - Button secondary lebar penuh "Kerjakan sekarang"
- **Task Card Compact** (halaman "Semua tugas" dan kalender): lebar 360, tinggi sekitar 72, padding 12/16, gap 12, garis bawah 1px. Isinya Date Tile sm, judul 1 baris `body/lg-strong`, meta `caption/md`, dan badge berlabel pendek.

### 7.3 Lesson Card & Stat Card

- **Lesson Card** (carousel "Pelajaran hari ini"): lebar 280 (256 di layar 320) · padding 16 · gap 14 · radius 12 · surface · garis 1px `border/default`. Kartu berikutnya mengintip sekitar 40px, dan kartu "sekarang" selalu pertama.
  - Atas: `clock` 16 + "08.30 – 10.00" `label/md` secondary
  - Mapel: Subject Tile md + nama `heading/h4` + guru `caption/md` secondary (gap 12)
  - Pemisah 1px `border/default`
  - Bawah: `map-pin` 16 + ruang `caption/md` · info kanan `label/md` `text/primary` ("Sisa 35 menit")
  - selesai: bg `bg/subtle`, badge success, tile opacity 60%, nama `text/secondary`, info `status/success/fg`
- **Carousel Indicator**: titik 6×6 radius 3 `border/strong`, gap 6. Titik aktif berbentuk pil 18×6 `bg/primary`. Hanya visual.
- **Stat Card**: lebar Fill (2 kartu berdampingan gap 12, masing-masing minimal 140 di 320) · padding 16 · gap 8 · radius 12 · garis 1px `border/default`.
  - Judul: ikon 16 + label `caption/md` secondary
  - Nilai: `display/sm`
  - tipe progres: bar 6px radius 3 (track + isi `status/success/solid`) + keterangan `caption/md` secondary
  - tipe naik: `trending-up` + keterangan `status/success/fg`
  - tipe turun: `trending-down` + keterangan `status/danger/fg`

### 7.4 Chart (halaman Nilai & Progres)

Prinsip: data siswa selalu `chart/self` (biru), pembanding `chart/compare` (abu). Angka selalu tertulis. **Tanpa nama siswa lain dan tanpa nomor peringkat.**

- **Chart Card**: padding 16 · gap 14 (tipe dibanding gap 12) · radius 12 · garis 1px `border/default`. Tipe: posisi, per-mapel, kehadiran, dibanding.
- **Compare Summary**: kiri "Rata-rata nilaimu" (`caption/md`) dengan angka `display/md` `text/default`; kanan "Rata-rata kelas" dengan angka `heading/h2` `text/secondary`.
- **Callout**: satu kalimat kesimpulan, padding 10/12, radius 8, `body/md-strong`.
  - primary: bg `bg/primary-subtle`, teks `text/primary`
  - neutral: bg `bg/subtle`
  - warning: bg `status/warning/bg`
  - Bukan pengganti Banner.
- **Histogram**: 5 rentang (<60, 60–69, 70–79, 80–89, 90–100), batang lebar 40.
  - Batang lain `chart/compare`. Batang milik siswa `chart/self` + penanda "Kamu" (`label/md` on-primary), angkanya `body/md-strong` `text/primary`.
  - Jumlah siswa ditulis di atas batang (`caption/md`). Sumbu `chart/grid`.
  - Garis rata-rata kelas putus-putus `text/secondary`.
  - Legenda: "Kamu 86,4" (kotak 10 `chart/self`) dan "Rata-rata kelas 79,2" (garis putus-putus).
- **Bar Comparison**: bar horizontal supaya nama mapel muat di 320. Isinya legenda Kamu / Rata-rata kelas, nama mapel `label/md`, dan selisih di kanan (`+6` `status/success/fg`, `−2` `status/danger/fg`). Urutkan dari selisih terkecil/negatif ke terbesar.
- **Stacked Bar**: komposisi kehadiran dalam bar setinggi 14px.
  - Warna segmen: Hadir `status/success/solid`, Izin `status/info/solid`, Sakit `status/warning/solid`, Alpa `status/danger/solid`.
  - Rincian di bawah bar: kotak warna 10 (radius 2), nama (`body/lg`), dan "47 hari · 94%" (`label/md` secondary).
  - Segmen kosong tidak digambar, tetapi tetap tercantum di rincian.
- **Comparison Row**: satu baris persen (self/compare), label `label/md`, persen `label/md` `text/primary`.

---

## 8. Komponen — navigasi

- **App Bar**: tinggi 64, bg `bg/page`, **tanpa garis dan tanpa bayangan**. Judul `heading/h4`.
  - **beranda**: padding 0/4/0/16, gap 12. Isinya Avatar md, sapaan (tanggal "Jumat, 4 Desember" `caption/md` secondary + "Halo, Dinda" `heading/h4`), dan lonceng 48 dengan Counter angka danger.
  - **halaman**: padding 0/4, gap 4. Isinya `arrow-left` (48), judul, dan `ellipsis-vertical` (48).
  - **cari**: `arrow-left`, kolom cari pil 44 tinggi (bg `bg/subtle`, padding 0/14, `search` 20), dan `x`.
  - Ikon app bar `text/default`, 24.
- **Bottom Nav**: tinggi 84 · padding 4/0/8/0 · bg surface · garis atas 1.5px `border/edge` · 4 item sama lebar.
  - **Nav Item** 80×70, padding 8/0, gap 4. Indikator pil 56×30 radius 15, ikon 22.
  - active: pil bg `bg/accent`, ikon `text/on-accent`, label `body/md-strong` `text/default`
  - inactive: tanpa pil, ikon dan label `label/md` `text/secondary`
  - Penanda opsional: dot atau angka (Counter). Label 14 dan tidak pernah disembunyikan.
  - **4 tujuan yang dipakai (sudah dikonfirmasi):**

| Urutan | Label | Ikon |
|---|---|---|
| 1 | Beranda | `house` |
| 2 | Kelas | `book-open` |
| 3 | Tugas | `file-text` |
| 4 | Profil Saya | `circle-user` |

  - "Nilai & kehadiran" tidak punya tab sendiri. Halaman itu dibuka dari kartu Ringkasan di Beranda dan dari Profil Saya.
  - Layar akar tab (mis. Profil Saya) tidak punya tombol kembali di app bar.

---

## 9. Komponen — feedback & pola layout

### 9.1 Feedback

- **Banner** (di dalam halaman, di atas konten): lebar 328 · padding 12/4/12/14 · gap 12 · radius 8 · **garis kiri 4px**.
  - Susunan: [ikon] [judul `body/lg-strong` `text/default` + keterangan `caption/md` `text/secondary`] [tombol tutup `x`, area 40]

| tone | latar | garis kiri | ikon (warna) |
|---|---|---|---|
| info | `status/info/bg` | `status/info/fg` | `info` (`status/info/fg`) |
| success | `status/success/bg` | `status/success/fg` | `circle-check` (`status/success/fg`) |
| warning | `accent/100` `#FFF6C2` | `accent/700` `#8A6A00` | `triangle-alert` (`accent/700`) |
| danger | `status/danger/bg` | `status/danger/fg` | `circle-alert` (`status/danger/fg`) |
| offline | `bg/inverse` (gelap, tanpa garis) | — | `wifi-off` (`bg/accent`); judul & keterangan `text/inverse` |

  Tone offline selalu tampil saat tidak ada koneksi.
- **Snackbar**: 328×56 · padding 4/4/4/16 · gap 12 · radius 8 · bg `bg/inverse`. Teks `body/lg` `text/inverse`, aksi `label/md` berwarna `bg/accent` (biru muda).
  - Muncul di atas bottom nav dan hilang setelah 4 detik, dengan fade 150ms.
  - tone: default, success, error.
- **Empty State**: padding 24/16, gap 8, terpusat. Isinya ilustrasi 160, judul `heading/h4`, kalimat bantuan `body/lg` secondary, dan **satu** aksi Button secondary. Kalimat selalu memberi langkah berikutnya, bukan sekadar "Tidak ada data".
  - tipe: semua-beres, offline, tidak-ditemukan

### 9.2 Pola layout (halaman Layout & Pola)

- **Section Header**: lebar Fill, `space-between`, gap 12. Judul `heading/h4`.
  - link: tinggi 44, tautan "Lihat semua" `label/md` `text/primary`
  - meta: tinggi 22, keterangan abu
- **Page Title** (judul di badan halaman, bukan app bar). Meta dan deskripsi opsional.
  - lg (login/sambutan): meta `caption/md` secondary, judul `display/sm`, deskripsi `body/lg` secondary, gap 8
  - md (halaman detail): meta `caption/md`, judul `heading/h2`, deskripsi `body/md` secondary, gap 4
- **Text Link**: tinggi 48, `label/md` `text/primary` (contoh "Lupa kata sandi?").
- **Day Divider**: tinggi 40, padding 16/16/8/16. Label DM Sans SemiBold 12, huruf kapital (`text-transform: uppercase`), letter-spacing 0.25%, `text/secondary` ("HARI INI · JUMAT 4 DES"). Hanya sebagai penanda kelompok.
- **Action Bar**: menempel di bawah layar, padding 12/16/16/16, gap 8, bg surface, garis atas 1px `border/default`. Isinya satu tombol utama lebar penuh dan tombol kedua (secondary) opsional.
- **List Group**: 2, 3, atau 4 item (di Figma ada juga 6, 8, dan 10).
- **Skeleton**: statis, **tanpa animasi shimmer**, berbentuk seperti komponen aslinya dengan blok `bg/subtle`.
  - judul 160×20, teks 2 baris 240×32
  - lesson-card 280×136, stat-card 158×122, task-card 328×190
  - tombol 328×48 radius 8

---

## 10. Template layar (dari Playground)

Semua layar disusun hanya dari instance komponen DS. Lebar 360 dan 320. Garis "batas layar 800" menandai lipatan layar pertama.

### 10.1 Login

- Latar `bg/surface`. Padding **40/24/24/24** di 360, **40/16/24/16** di 320. Kolom vertikal dengan gap 28.
  1. **Kepala**: Page Title lg
  2. **Form** (gap 14): Text Field (NIS), Password Field, baris `space-between` [Checkbox "Ingat saya di HP ini" | Text Link "Lupa kata sandi?"], Button primary lebar penuh
  3. **Spacer** (mengisi sisa tinggi)
  4. **Kaki** (gap 4, rata tengah): "Butuh bantuan? Hubungi wali kelas atau admin sekolah." `caption/md` secondary dan "Versi 0.3.0" `caption/md` `text/disabled`
- State:
  - memuat: Button loading
  - gagal: Banner danger di atas form
  - offline: Banner offline di atas form

### 10.2 Dashboard siswa (Beranda)

- Latar `bg/page`. App Bar beranda di atas, Bottom Nav menempel di bawah.
- **Konten**: padding atas 8, bawah 28, **gap antar section 28**. Tiap section padding kiri-kanan 16, gap header ke isi 12.
  1. **Pelajaran hari ini**: Section Header meta, carousel geser horizontal (padding kiri 16, gap 12, Lesson Card 280; 256 di 320), lalu Carousel Indicator di tengah
  2. **Ringkasan**: Section Header meta, 2 Stat Card berdampingan (gap 12), dan Button secondary lebar penuh
  3. **Tugas aktif**: Section Header link ("Lihat semua") dan Task Card bertumpuk (gap 12)
  4. **Mata pelajaran kamu**: Section Header meta dan List Group
- State:
  - **memuat**: Skeleton (judul, lesson-card ×2, stat-card ×2, tombol, task-card ×2)
  - **kosong**: Banner di "Pelajaran hari ini" dan Empty State "semua-beres" di "Tugas aktif"

### 10.3 Detail nilai & kehadiran

- Latar `bg/page`. App Bar halaman.
- Konten: padding 4/16/32/16, gap 16.
  - Segmented (Nilai / Kehadiran)
  - Chart Card. Tab nilai: posisi dan per-mapel. Tab kehadiran: kehadiran dan dibanding.
  - Catatan kaki `caption/md` secondary: "Data diperbarui setiap guru memasukkan nilai atau absensi. Terakhir 3 Des 2026, 15.20."

### 10.4 Halaman Testing (draf, belum final)

Halaman Testing berisi draf alur yang belum jadi standar:
- Splash dan onboarding (L1–L3)
- Masuk (P0: pertama kali, sekolah tersimpan, gagal, terkunci, orang tua)
- Ganti kata sandi (P2)
- Cek data diri (P3)
- Foto profil (P4)
- Izin notifikasi (P5)
- Selesai (P6)
- Profil siswa/guru (A6)
- Mata pelajaran, detail, Kelas saya, halaman mapel, dan pemutar materi (B2–B6)

Halaman ini juga memuat **usulan navigasi 9 Des 2026**. Bottom nav-nya (Beranda · Kelas · Tugas · Profil Saya) **sudah dikonfirmasi** dan dipakai di bagian 8. Tombol danger versi outline dicatat sebagai komponen yang belum ada.

Selain bottom nav, pakai halaman ini sebagai referensi alur saja, dan konfirmasi ke desainer sebelum di-slicing.

---

## 11. Bahasa & format konten

- Bahasa Indonesia santai dan jelas, menyapa siswa dengan "kamu". Selalu tunjukkan langkah berikutnya.
- Pesan error menjelaskan cara memperbaiki ("Sinyal sedang lemah. Data terakhir tetap tersimpan di HP.").
- Pemisah meta memakai titik tengah dengan spasi: `Matematika · Bu Rina`.
- Jam memakai titik: `23.59`. Rentang memakai en dash: `08.30 – 10.00`.
- Tanggal: `Jumat, 4 Desember`, `3 Des 2026, 15.20`. Bulan di Date Tile kapital 3 huruf: `DES`.
- Desimal memakai koma: `86,4`, `78,2`. Persen tanpa spasi: `94%`. Nilai: `88` + `/100`.

---

## 12. Aksesibilitas & performa

- Area sentuh minimal 48×48 dan jarak antar target minimal 8px.
- Icon Button dan ikon yang bisa diketuk wajib punya `aria-label`. Label checkbox bisa diketuk.
- Fokus keyboard memakai cincin dua lapis (lihat Button). Fokus input memakai garis 2px `border/focus`.
- Status tidak boleh hanya warna: badge punya ikon, progress punya teks, chart punya angka.
- Kontras AA: teks sekunder minimal 4.5:1, garis input dan checkbox 3:1.
- Ringan untuk HP spek rendah:
  - satu font (4 bobot)
  - tanpa animasi shimmer atau animasi berat (snackbar fade 150ms sudah cukup)
  - SVG ilustrasi di bawah 10 KB

---

## 13. Catatan: teks Figma yang sudah usang (ikuti nilai token/komponen)

v0.3 mengganti arah dari "buku tulis" (v0.2: kertas hangat, stabilo kuning, tepi bawah tebal) ke gaya profesional. Beberapa teks penjelasan di Figma belum ikut diperbarui:

| Teks di Figma | Yang benar (nilai aktual) |
|---|---|
| Label hex di halaman Color untuk neutral (mis. `#F8F7F4`, `#1C1B18`) | Neutral abu dingin: `#F7F8FA` … `#111827` (tabel 1.1) |
| Halaman Color: `bg/accent = accent/400 #FFE45C` (stabilo) | `bg/accent` = primary/50 `#EEF1FF` (biru muda), `text/on-accent` = primary/700 |
| Deskripsi Button/Text Field/Task Card: "tepi bawah tebal 2.5–3px", "garis buku" | Tidak ada tepi tebal. Garis 1px biasa; pressed = warna lebih gelap + isi turun 2px |
| Deskripsi Avatar/Nav Item/Featured/Snackbar/File Upload: "stabilo" | Semua memakai `bg/accent` biru muda |
| Deskripsi Empty State: "judul 18 Bold" | Judul `heading/h4` (16 SemiBold) |
| Halaman Typography: app bar `heading/h3` | Komponen App Bar memakai `heading/h4` |
| Halaman Typography: h4 -0.2%, label/sm 0.3% | Text style: h4 -0.25%, label/sm 0.25% |
| Deskripsi variabel radius "(12)", "(16)", "(24)" | Nilai aktual: lg 8, xl 12, 2xl 16 |
| Semantic `border/strong` disebut "garis input" | Field input memakai `border/edge` 1px; `border/strong` dipakai checkbox |
| Changelog v0.3 ("Beranda, Mata Pelajaran, Nilai & Progres, Akun Saya") dan komponen Bottom Nav ("Beranda, Kelas, Penilaian, Akun Saya") | **Sudah dikonfirmasi: Beranda, Kelas, Tugas, Profil Saya** (bagian 8) |
| Token `size/appbar` 56, `size/bottomnav` 56 | Komponen: App Bar 64, Bottom Nav 84 |

---

## 14. Starter CSS (token → CSS variables)

Salin ke file CSS utama. Nama variabel mengikuti nama token Figma (`/` diganti `-`).

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

:root {
  /* ---------- Primitive ---------- */
  --color-white: #FFFFFF;
  --color-neutral-50: #F7F8FA;  --color-neutral-100: #EFF1F4; --color-neutral-200: #E2E5EA;
  --color-neutral-300: #CBD0D8; --color-neutral-400: #9AA1AD; --color-neutral-500: #6B7280;
  --color-neutral-600: #4B5563; --color-neutral-700: #374151; --color-neutral-800: #1F2937;
  --color-neutral-900: #111827;
  --color-primary-50: #EEF1FF;  --color-primary-100: #DDE3FF; --color-primary-200: #BCC7FF;
  --color-primary-300: #93A3FB; --color-primary-400: #6B7CF3; --color-primary-500: #4A5AE8;
  --color-primary-600: #3443D6; --color-primary-700: #2A35B0; --color-primary-800: #232D8A;
  --color-primary-900: #1C2466;
  --color-accent-50: #FFFCEB; --color-accent-100: #FFF6C2; --color-accent-300: #FFEC80;
  --color-accent-400: #FFE45C; --color-accent-700: #8A6A00;
  --color-info-100: #E0F2FE;    --color-info-700: #0369A1;    --color-info-800: #075985;
  --color-success-100: #DCFCE7; --color-success-700: #15803D; --color-success-800: #166534;
  --color-warning-100: #FEF3C7; --color-warning-700: #B45309; --color-warning-800: #92400E;
  --color-danger-100: #FEE2E2;  --color-danger-600: #DC2626;  --color-danger-700: #B91C1C;
  --color-danger-800: #991B1B;

  /* ---------- Semantic: bg ---------- */
  --color-bg-page: var(--color-neutral-50);
  --color-bg-surface: var(--color-white);
  --color-bg-subtle: var(--color-neutral-100);
  --color-bg-primary: var(--color-primary-600);
  --color-bg-primary-pressed: var(--color-primary-800);
  --color-bg-primary-subtle: var(--color-primary-50);
  --color-bg-disabled: var(--color-neutral-200);
  --color-bg-accent: var(--color-primary-50);
  --color-bg-accent-subtle: var(--color-neutral-50);
  --color-bg-inverse: var(--color-neutral-900);
  --color-bg-danger: var(--color-danger-600);
  --color-bg-danger-pressed: var(--color-danger-800);

  /* ---------- Semantic: text ---------- */
  --color-text-default: var(--color-neutral-900);
  --color-text-secondary: var(--color-neutral-600);
  --color-text-primary: var(--color-primary-700);
  --color-text-on-primary: var(--color-white);
  --color-text-on-accent: var(--color-primary-700);
  --color-text-inverse: var(--color-white);
  --color-text-disabled: var(--color-neutral-400);
  --color-text-danger: var(--color-danger-700);

  /* ---------- Semantic: border ---------- */
  --color-border-default: var(--color-neutral-200);
  --color-border-edge: var(--color-neutral-200);
  --color-border-strong: var(--color-neutral-500);
  --color-border-focus: var(--color-primary-600);
  --color-border-danger: var(--color-danger-600);
  --color-border-primary: var(--color-primary-600);
  --color-border-accent: var(--color-primary-300);
  --color-progress-track: var(--color-neutral-200);

  /* ---------- Semantic: status ---------- */
  --color-status-neutral-bg: var(--color-neutral-100);
  --color-status-neutral-fg: var(--color-neutral-800);
  --color-status-neutral-solid: var(--color-neutral-700);
  --color-status-info-bg: var(--color-info-100);
  --color-status-info-fg: var(--color-info-800);
  --color-status-info-solid: var(--color-info-700);
  --color-status-success-bg: var(--color-success-100);
  --color-status-success-fg: var(--color-success-800);
  --color-status-success-solid: var(--color-success-700);
  --color-status-warning-bg: var(--color-warning-100);
  --color-status-warning-fg: var(--color-warning-800);
  --color-status-warning-solid: var(--color-warning-700);
  --color-status-danger-bg: var(--color-danger-100);
  --color-status-danger-fg: var(--color-danger-800);
  --color-status-danger-solid: var(--color-danger-700);

  /* ---------- Semantic: chart ---------- */
  --color-chart-self: var(--color-primary-600);
  --color-chart-compare: var(--color-neutral-300);
  --color-chart-grid: var(--color-neutral-200);

  /* ---------- Mata pelajaran ---------- */
  --color-subject-biru-bg: #DCEBFF;   --color-subject-biru-fg: #1D4E9E;
  --color-subject-hijau-bg: #DDF4E4;  --color-subject-hijau-fg: #1F6B3A;
  --color-subject-oranye-bg: #FFE7D4; --color-subject-oranye-fg: #9A4510;
  --color-subject-merah-bg: #FFE0E3;  --color-subject-merah-fg: #A3253A;
  --color-subject-ungu-bg: #EDE3FF;   --color-subject-ungu-fg: #5B2DA8;
  --color-subject-toska-bg: #D5F3F0;  --color-subject-toska-fg: #11655E;
  --color-subject-kuning-bg: #FFF1C7; --color-subject-kuning-fg: #7A5600;
  --color-subject-coklat-bg: #F1E6DC; --color-subject-coklat-fg: #6E4A2E;

  /* ---------- Spacing ---------- */
  --spacing-1: 0.25rem; --spacing-2: 0.5rem;  --spacing-3: 0.75rem; --spacing-4: 1rem;
  --spacing-5: 1.25rem; --spacing-6: 1.5rem;  --spacing-8: 2rem;    --spacing-10: 2.5rem;
  --spacing-12: 3rem;   --spacing-16: 4rem;
  --space-page-x: var(--spacing-4);
  --space-section: var(--spacing-6);
  --space-card-padding: var(--spacing-4);
  --space-stack-xs: var(--spacing-1);
  --space-stack-sm: var(--spacing-2);
  --space-stack-md: var(--spacing-3);
  --space-stack-lg: var(--spacing-4);
  --space-inline: var(--spacing-2);
  --space-control-x: var(--spacing-4);
  --space-badge-x: var(--spacing-2);

  /* ---------- Size ---------- */
  --size-touch: 48px; --size-button: 48px; --size-button-sm: 40px; --size-input: 48px;
  --size-list-item: 56px; --size-appbar: 64px; --size-bottomnav: 84px;
  --size-badge: 24px; --size-progress: 8px;
  --size-icon-sm: 20px; --size-icon-md: 24px; --size-icon-lg: 32px;
  --size-avatar-sm: 32px; --size-avatar-md: 40px; --size-avatar-lg: 56px;

  /* ---------- Radius ---------- */
  --radius-md: 6px; --radius-lg: 8px; --radius-xl: 12px; --radius-2xl: 16px; --radius-full: 999px;

  /* ---------- Elevasi & fokus ---------- */
  --shadow-elevation-2: 0 4px 12px rgba(15, 23, 41, 0.10);   /* hanya sheet & modal */
  --ring-focus: 0 0 0 2px var(--color-bg-surface), 0 0 0 4px var(--color-text-default);

  /* ---------- Font ---------- */
  --font-sans: 'DM Sans', system-ui, sans-serif;
}

body { font-family: var(--font-sans); color: var(--color-text-default); background: var(--color-bg-page); }

/* ---------- Gaya teks ---------- */
.text-display-lg    { font: 700 32px/40px var(--font-sans); letter-spacing: -0.015em; }
.text-display-md    { font: 700 28px/36px var(--font-sans); letter-spacing: -0.015em; }
.text-display-sm    { font: 700 24px/32px var(--font-sans); letter-spacing: -0.01em; }
.text-heading-h1    { font: 600 22px/28px var(--font-sans); letter-spacing: -0.01em; }
.text-heading-h2    { font: 600 20px/28px var(--font-sans); letter-spacing: -0.005em; }
.text-heading-h3    { font: 600 18px/24px var(--font-sans); letter-spacing: -0.005em; }
.text-heading-h4    { font: 600 16px/22px var(--font-sans); letter-spacing: -0.0025em; }
.text-body-lg       { font: 400 16px/24px var(--font-sans); }
.text-body-lg-strong{ font: 600 16px/24px var(--font-sans); }
.text-body-md       { font: 400 14px/20px var(--font-sans); }
.text-body-md-strong{ font: 600 14px/20px var(--font-sans); }
.text-body-sm       { font: 400 12px/16px var(--font-sans); }
.text-label-lg      { font: 600 16px/24px var(--font-sans); }
.text-label-md      { font: 600 14px/20px var(--font-sans); }
.text-label-sm      { font: 600 12px/16px var(--font-sans); letter-spacing: 0.0025em; }
.text-label-xs      { font: 700 12px/16px var(--font-sans); letter-spacing: 0.005em; }
.text-caption-md    { font: 500 14px/20px var(--font-sans); }
.text-caption-sm    { font: 500 12px/16px var(--font-sans); }
```

---

## 15. Checklist sebelum menyerahkan layar

- [ ] Dicek di lebar 360 dan 320 tanpa teks terpotong atau tumpang tindih.
- [ ] Hanya memakai variabel semantic, tanpa hex lepas.
- [ ] Font DM Sans dengan gaya teks dari tabel bagian 2. Isi input 16px.
- [ ] Semua kontrol minimal 48px dan jarak antar target minimal 8px.
- [ ] Tidak ada bayangan, kecuali sheet/modal. Kedalaman memakai garis 1px.
- [ ] Ada state memuat (skeleton statis), kosong (empty state), gagal (pesan + Coba lagi), dan offline (banner offline).
- [ ] Status tugas memakai label dan role dari tabel pemetaan (bagian 6.4).
- [ ] Hanya satu tombol primary dan maksimal satu Task Card Featured per layar.
- [ ] Ikon Lucide stroke 1.75, dan ikon yang bisa diketuk punya `aria-label`.
