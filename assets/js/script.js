/* ==========================================================================
   LMS SMK UMMI Bogor: alur lengkap (app.html)
   1. Pindah layar (hash #nama-layar atau #nama-layar/state untuk review)
   2. Splash sebagai animasi loading
   3. Slider onboarding (geser, seret mouse, tombol panah, keyboard)
   4. Form masuk: lihat sandi, gagal, terkunci, berhasil
   5. Bantuan bersama: field error, sheet, snackbar, koneksi, foto
   6. P2 Ganti kata sandi
   7. P3 Cek data diri + sheet lapor data salah
   8. P4 Foto profil
   9. P5 Izin notifikasi & P6 Selesai
   10. A6 Profil & Ubah kontak
   11. Reset Password: email, kode OTP (timer & Kirim Ulang), kata sandi baru
   12. Beranda siswa (memuat, kosong, carousel) & Nilai kehadiran (tab)
   13. Tugas, detail tugas, kumpulkan, kuis (timer, daftar soal), hasil & pembahasan
   ========================================================================== */
{
  /* ---------- Pengaturan ---------- */

  const SPLASH_MS = 2400;                 // lama splash tampil (animasi selesai di 1,5 detik)
  const MAX_PERCOBAAN = 3;                // salah ke-3 → terkunci
  const LAMA_KUNCI_MS = 10 * 60 * 1000;   // 10 menit
  const LAMA_MEMUAT_MS = 900;             // skeleton Profil & Beranda
  const LAMA_SNACKBAR_MS = 4000;
  const KUNCI_STORAGE = 'lms-ummi-kunci';
  const INGAT_STORAGE = 'lms-ummi-identitas';
  const SESI_STORAGE = 'lms-ummi-sesi';   // "Tetap masuk di HP ini"
  const KODE_OTP = '1234';                // kode OTP contoh (belum ada server email)
  const LAMA_OTP_MS = 2 * 60 * 1000;      // 02:00 sebelum "Kirim Ulang" muncul
  const PESAN_EMAIL_SALAH = 'Masukkan email yang benar, contoh nama@gmail.com.';

  // Akun contoh untuk prototipe (belum ada server). Sandi ini juga sandi default dari sekolah.
  const SANDI_DEFAULT = 'ummi1234';
  const AKUN_CONTOH = [
    { identitas: 'faiq@gmail.com', sandi: SANDI_DEFAULT },
    { identitas: '0061234567', sandi: SANDI_DEFAULT },
  ];

  // Data profil sesuai frame Figma A6
  const PROFIL = {
    siswa: { nama: 'Dinda Aulia', inisial: 'DA', peran: 'Siswa · XI TKJ 1', email: 'dinda.aulia@gmail.com', hp: '0812 3456 7890' },
    guru: { nama: 'Rina Kartika, S.Pd.', inisial: 'RK', peran: 'Guru · SMK UMMI Bogor', email: 'rina.kartika@contoh.sch.id', hp: '0813 2468 1357' },
  };

  // Email yang sudah dipakai akun lain (untuk state "Ubah kontak gagal")
  const EMAIL_TERPAKAI = ['dinda.aulia@gmail.com', 'rina.kartika@contoh.sch.id'];

  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const screens = document.querySelectorAll('[data-screen]');
  const urutanLayar = [...screens].map((screen) => screen.dataset.screen).filter((nama) => nama !== 'splash');

  /* ---------- Keadaan aplikasi ---------- */

  let layarAktif = '';
  let peran = 'siswa';              // profil yang tampil: siswa atau guru
  let simulasiOffline = false;      // dari link review #nama/offline
  let fotoUrl = null;               // foto profil yang sudah terpasang
  let profilDimuat = false;
  let berandaDimuat = false;
  let snackbarBerikut = null;       // pesan snackbar setelah pindah layar
  let pesanMasukBerikut = null;     // banner di layar Masuk setelah reset password

  /* ---------- Penyimpanan lokal (aman bila diblokir browser) ---------- */

  function simpan(kunci, nilai) {
    try {
      if (nilai === null) localStorage.removeItem(kunci);
      else localStorage.setItem(kunci, nilai);
    } catch (e) { /* abaikan */ }
  }

  function ambil(kunci) {
    try {
      return localStorage.getItem(kunci);
    } catch (e) {
      return null;
    }
  }

  /* ==========================================================================
     1. PINDAH LAYAR
     ========================================================================== */

  // Fungsi yang dijalankan saat layar tertentu tampil (diisi di bagian 4–10)
  const saatTampil = {};

  // Tampilkan satu layar, sembunyikan yang lain
  function tampilkanLayar(nama, state) {
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
    tutupSnackbar();
    layarAktif = nama;

    screens.forEach((screen) => {
      screen.hidden = screen.dataset.screen !== nama;
      if (!screen.hidden) {
        document.title = screen.dataset.title;
        screen.focus({ preventScroll: true });
      }
    });
    window.scrollTo(0, 0);
    if (saatTampil[nama]) saatTampil[nama](state);
  }

  // Baca hash: "#profil" atau "#profil/offline". Hash kosong → beranda (bila tetap masuk) atau onboarding
  function bacaHash() {
    const [nama, state] = location.hash.slice(1).split('/');
    if (urutanLayar.includes(nama)) return { nama, state };
    return { nama: ambil(SESI_STORAGE) ? 'beranda' : 'onboarding', state: undefined };
  }

  function bukaDariHash() {
    const { nama, state } = bacaHash();
    simulasiOffline = state === 'offline';
    tampilkanLayar(nama, state);
  }

  // Pindah layar lewat hash agar tombol Back browser bekerja
  function pergiKe(nama) {
    if (location.hash === '#' + nama) bukaDariHash();
    else location.hash = nama;
  }

  // Posisi gulir diatur sendiri (selalu ke atas saat ganti layar), jangan dipulihkan browser saat muat ulang
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  window.addEventListener('hashchange', bukaDariHash);

  // Semua tombol ber-atribut data-go="nama-layar"
  document.querySelectorAll('[data-go]').forEach((tombol) => {
    tombol.addEventListener('click', () => pergiKe(tombol.dataset.go));
  });

  // Tombol kembali yang mengikuti riwayat browser
  document.querySelectorAll('[data-kembali]').forEach((tombol) => {
    tombol.addEventListener('click', () => history.back());
  });

  /* ==========================================================================
     2. SPLASH (animasi loading)
     ========================================================================== */

  function mulaiSplash() {
    tampilkanLayar('splash');
    setTimeout(bukaDariHash, kurangiGerak ? 800 : SPLASH_MS);
  }

  /* ==========================================================================
     3. SLIDER ONBOARDING
     ========================================================================== */

  const track = document.querySelector('[data-slider]');
  const slides = track.children;
  const dots = document.querySelectorAll('[data-dot]');
  const tombolLanjut = document.querySelector('[data-slider-next]');
  let seret = null;        // data seret mouse (null = tidak sedang diseret)

  let slideTujuan = 0;     // slide yang dituju (tetap benar walau animasi geser belum selesai)
  let timerScroll = null;

  // Posisi kiri slide ke-n di dalam track (pakai posisi asli, bukan lebar dibulatkan)
  function posisiSlide(nomor) {
    return slides[nomor].offsetLeft - slides[0].offsetLeft;
  }

  // Nomor slide yang paling dekat dengan posisi geser sekarang
  function slideAktif() {
    const lebar = slides[0].getBoundingClientRect().width;
    if (!lebar) return 0;   // layar onboarding sedang tersembunyi
    return Math.round(track.scrollLeft / lebar);
  }

  // Titik indikator mengikuti slide
  function perbaruiIndikator(aktif) {
    dots.forEach((dot, i) => dot.classList.toggle('carousel-indicator__dot--active', i === aktif));
  }

  // Geser ke slide tertentu dengan animasi
  function geserKe(nomor) {
    slideTujuan = Math.max(0, Math.min(nomor, slides.length - 1));
    perbaruiIndikator(slideTujuan);
    track.scrollTo({ left: posisiSlide(slideTujuan), behavior: kurangiGerak ? 'auto' : 'smooth' });
  }

  // Digeser jari/trackpad: indikator ikut, slide tujuan dicatat setelah geseran berhenti
  track.addEventListener('scroll', () => {
    if (seret) return;
    clearTimeout(timerScroll);
    timerScroll = setTimeout(() => {
      slideTujuan = slideAktif();
      perbaruiIndikator(slideTujuan);
    }, 120);
  }, { passive: true });

  // Panah: slide berikutnya, atau ke Sambutan setelah slide terakhir
  tombolLanjut.addEventListener('click', () => {
    if (slideTujuan < slides.length - 1) geserKe(slideTujuan + 1);
    else pergiKe('sambutan');
  });

  // Keyboard kiri/kanan saat slider difokus
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); geserKe(slideTujuan + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); geserKe(slideTujuan - 1); }
  });

  // Seret dengan mouse (di HP/trackpad cukup geser biasa)
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    seret = { x: e.clientX, scroll: track.scrollLeft, awal: slideTujuan };
    track.classList.add('onboarding__track--dragging');
    track.setPointerCapture(e.pointerId);
  });

  track.addEventListener('pointermove', (e) => {
    if (!seret) return;
    track.scrollLeft = seret.scroll - (e.clientX - seret.x);
  });

  function selesaiSeret(e) {
    if (!seret) return;
    const jarak = e.clientX - seret.x;
    const ambang = track.clientWidth * 0.15;   // seret 15% lebar → pindah slide
    let tujuan = seret.awal;
    if (jarak < -ambang) tujuan += 1;
    if (jarak > ambang) tujuan -= 1;
    track.classList.remove('onboarding__track--dragging');
    seret = null;
    geserKe(tujuan);
  }

  track.addEventListener('pointerup', selesaiSeret);
  track.addEventListener('pointercancel', selesaiSeret);

  // Jaga slide tetap pas saat ukuran layar berubah
  window.addEventListener('resize', () => {
    track.scrollLeft = posisiSlide(slideTujuan);
  });

  /* ==========================================================================
     4. FORM MASUK
     ========================================================================== */

  const form = document.querySelector('[data-login-form]');
  const appBar = document.querySelector('[data-login-appbar]');
  const alertBox = document.querySelector('[data-login-alert]');
  const alertIcon = document.querySelector('[data-alert-icon]');
  const alertTitle = document.querySelector('[data-alert-title]');
  const alertDesc = document.querySelector('[data-alert-desc]');
  const inputIdentitas = form.elements.identitas;
  const inputSandi = form.elements.sandi;
  const bantuanSandi = document.querySelector('[data-password-help]');
  const ingatSaya = document.querySelector('[data-remember]');
  const tombolMasuk = document.querySelector('[data-login-submit]');

  let jumlahSalah = 0;
  let timerKunci = null;

  /* ---------- Lihat / sembunyikan sandi (semua field sandi) ---------- */

  document.querySelectorAll('[data-password-toggle]').forEach((tombol) => {
    const input = tombol.parentElement.querySelector('input');
    tombol.addEventListener('click', () => {
      const tampil = input.type === 'password';
      input.type = tampil ? 'text' : 'password';
      tombol.setAttribute('aria-pressed', String(tampil));
      tombol.setAttribute('aria-label', tampil ? 'Sembunyikan sandi' : 'Tampilkan sandi');
      tombol.querySelector('img').src = tampil ? 'assets/img/icon-eye.svg' : 'assets/img/icon-eye-off.svg';
    });
  });

  /* ---------- Tampilan pesan (Banner) ---------- */

  function tampilkanPesan(jenis, judul, deskripsi) {
    const berhasil = jenis === 'success';
    alertBox.classList.toggle('alert--danger', !berhasil);
    alertBox.classList.toggle('alert--success', berhasil);
    alertBox.setAttribute('role', berhasil ? 'status' : 'alert');
    alertIcon.src = berhasil ? 'assets/img/icon-circle-check.svg' : 'assets/img/icon-circle-alert.svg';
    alertTitle.textContent = judul;
    alertDesc.textContent = deskripsi;
    alertBox.hidden = false;
  }

  // Kembali ke tampilan "Masuk / pertama kali"
  function kembaliNormal() {
    alertBox.hidden = true;
    appBar.classList.remove('app-bar--compact');
    form.classList.add('login-form--tight');
    inputSandi.classList.remove('form-field__input--muted');
    bantuanSandi.textContent = 'Minimal 8 karakter.';
    tombolMasuk.disabled = false;
  }

  // Tampilan frame "Masuk / gagal" dan "Masuk / terkunci"
  function gayaGagal(appBarRingkas) {
    appBar.classList.toggle('app-bar--compact', appBarRingkas);
    form.classList.remove('login-form--tight');
    inputSandi.classList.add('form-field__input--muted');
    bantuanSandi.textContent = 'Ketik ulang kata sandi.';
  }

  /* ---------- Gagal ---------- */

  function tampilkanGagal() {
    const sisa = MAX_PERCOBAAN - jumlahSalah;
    tampilkanPesan('danger', 'NIS atau kata sandi salah', `Sisa ${sisa} kali coba sebelum dikunci 10 menit.`);
    gayaGagal(true);
  }

  /* ---------- Terkunci ---------- */

  function sisaKunciMs() {
    const sampai = Number(ambil(KUNCI_STORAGE));
    return sampai ? sampai - Date.now() : 0;
  }

  function kunciForm() {
    simpan(KUNCI_STORAGE, String(Date.now() + LAMA_KUNCI_MS));
    perbaruiStatusKunci();
  }

  // Cek kunci: tampilkan sisa menit, atau buka lagi bila waktunya habis
  function perbaruiStatusKunci() {
    clearInterval(timerKunci);
    const sisa = sisaKunciMs();

    if (sisa <= 0) {
      if (ambil(KUNCI_STORAGE)) {
        simpan(KUNCI_STORAGE, null);
        jumlahSalah = 0;
        kembaliNormal();
      }
      return;
    }

    const menit = Math.ceil(sisa / 60000);
    tampilkanPesan('danger', 'Terlalu banyak percobaan', `Coba lagi dalam ${menit} menit.`);
    gayaGagal(false);
    tombolMasuk.disabled = true;
    timerKunci = setInterval(perbaruiStatusKunci, 1000);
  }

  saatTampil.masuk = () => {
    perbaruiStatusKunci();
    if (!pesanMasukBerikut) return;
    tampilkanPesan('success', ...pesanMasukBerikut);
    pesanMasukBerikut = null;
  };

  /* ---------- Berhasil: lanjut ke langkah Buat akun ---------- */

  function cocokAkun(identitas, sandi) {
    return AKUN_CONTOH.some((akun) => akun.identitas === identitas.toLowerCase() && akun.sandi === sandi);
  }

  function berhasilMasuk() {
    jumlahSalah = 0;
    kembaliNormal();
    simpan(INGAT_STORAGE, ingatSaya.checked ? inputIdentitas.value.trim() : null);
    inputSandi.value = '';
    peran = 'siswa';
    profilDimuat = false;
    berandaDimuat = false;
    pergiKe('ganti-sandi');
  }

  /* ---------- Kirim form ---------- */

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sisaKunciMs() > 0) return;

    if (cocokAkun(inputIdentitas.value.trim(), inputSandi.value)) {
      berhasilMasuk();
      return;
    }

    jumlahSalah += 1;
    if (jumlahSalah >= MAX_PERCOBAAN) kunciForm();
    else tampilkanGagal();
    inputSandi.focus();
  });

  // Mulai mengetik ulang sandi → titik kembali berwarna normal
  inputSandi.addEventListener('input', () => inputSandi.classList.remove('form-field__input--muted'));

  // "Ingat saya": isi NIS/email dari kunjungan sebelumnya
  const identitasTersimpan = ambil(INGAT_STORAGE);
  if (identitasTersimpan) {
    inputIdentitas.value = identitasTersimpan;
    ingatSaya.checked = true;
  }

  /* ==========================================================================
     5. BANTUAN BERSAMA
     ========================================================================== */

  /* ---------- Field error: garis merah + ikon + pesan ---------- */

  // Simpan teks bantuan normal setiap field agar bisa dikembalikan
  document.querySelectorAll('[data-help-text]').forEach((teks) => {
    teks.dataset.normal = teks.textContent;
  });

  function tampilkanErrorField(field, pesan) {
    field.classList.add('form-field--error');
    field.querySelector('[data-help-icon]').hidden = false;
    field.querySelector('[data-help-text]').textContent = pesan;
    field.querySelector('input').setAttribute('aria-invalid', 'true');
  }

  function hapusErrorField(field) {
    const teks = field.querySelector('[data-help-text]');
    field.classList.remove('form-field--error');
    field.querySelector('[data-help-icon]').hidden = true;
    teks.textContent = teks.dataset.normal;
    field.querySelector('input').removeAttribute('aria-invalid');
  }

  /* ---------- Bottom sheet (dialog) ---------- */

  function bukaSheet(sheet) {
    sheet.returnValue = '';
    if (!sheet.open) sheet.showModal();
  }

  // Ketuk lapisan gelap di luar sheet → tutup
  document.querySelectorAll('dialog').forEach((sheet) => {
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) sheet.close('');
    });
  });

  /* ---------- Snackbar ---------- */

  const snackbar = document.querySelector('[data-snackbar]');
  const snackbarTeks = document.querySelector('[data-snackbar-teks]');
  let timerSnackbar = null;

  function tampilkanSnackbar(teks) {
    // Layar tanpa Bottom Nav: snackbar turun ke 16 dari bawah
    const layar = document.querySelector(`[data-screen="${layarAktif}"]`);
    snackbar.classList.toggle('snackbar--rendah', !layar || !layar.querySelector('.bottom-nav'));
    snackbarTeks.textContent = teks;
    snackbar.hidden = false;
    clearTimeout(timerSnackbar);
    timerSnackbar = setTimeout(tutupSnackbar, LAMA_SNACKBAR_MS);
  }

  function tutupSnackbar() {
    clearTimeout(timerSnackbar);
    snackbar.hidden = true;
  }

  document.querySelector('[data-snackbar-tutup]').addEventListener('click', tutupSnackbar);

  /* ---------- Koneksi ---------- */

  function sedangOffline() {
    return simulasiOffline || !navigator.onLine;
  }

  window.addEventListener('online', perbaruiKoneksi);
  window.addEventListener('offline', perbaruiKoneksi);

  function perbaruiKoneksi() {
    if (layarAktif === 'ganti-sandi' && sedangOffline()) aturOfflineSandi(true);
    if (layarAktif === 'profil') aturOfflineProfil();
    if (layarAktif === 'tugas') aturOfflineTugas(sedangOffline());
    if (layarAktif === 'kuis') tampilkanSoal();
  }

  /* ---------- Foto profil ---------- */

  const inputGaleri = document.querySelector('[data-input-galeri]');
  const inputKamera = document.querySelector('[data-input-kamera]');
  const tandaDipakai = document.querySelector('[data-inisial-dipakai]');
  let tujuanFoto = 'setup';   // 'setup' (P4) atau 'profil' (tombol Ubah foto)

  // Hanya JPG atau PNG
  function formatFotoBenar(file) {
    if (file.type) return file.type === 'image/jpeg' || file.type === 'image/png';
    return /\.(jpe?g|png)$/i.test(file.name);
  }

  function pasangFoto(file) {
    if (fotoUrl) URL.revokeObjectURL(fotoUrl);
    fotoUrl = file ? URL.createObjectURL(file) : null;
    perbaruiAvatar();
  }

  // Semua avatar (P4, P6, Profil): foto bila ada, selain itu inisial
  function perbaruiAvatar() {
    document.querySelectorAll('[data-avatar-foto]').forEach((img) => {
      img.hidden = !fotoUrl;
      if (fotoUrl) img.src = fotoUrl;
    });
    document.querySelectorAll('[data-avatar-inisial]').forEach((inisial) => {
      inisial.hidden = Boolean(fotoUrl);
    });
    tandaDipakai.hidden = Boolean(fotoUrl);
  }

  // File dipilih dari galeri atau kamera
  function saatFileDipilih(input) {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    if (tujuanFoto === 'profil') unggahFotoProfil(file);
    else pilihFotoSetup(file);
  }

  inputGaleri.addEventListener('change', () => saatFileDipilih(inputGaleri));
  inputKamera.addEventListener('change', () => saatFileDipilih(inputKamera));

  /* ==========================================================================
     6. FORM KATA SANDI BARU (P2 Ganti kata sandi & Reset Password)
     ========================================================================== */

  const IKON_SYARAT = { ok: 'icon-req-ok.svg', todo: 'icon-req-todo.svg', error: 'icon-req-error.svg' };

  function cekSyarat(sandi) {
    return {
      panjang: sandi.length >= 8,
      campur: /[a-z]/i.test(sandi) && /\d/.test(sandi),
      beda: sandi.length > 0 && sandi !== SANDI_DEFAULT,
    };
  }

  // Pasang syarat sandi pada satu form. cekDulu() boleh menahan kirim (mis. offline),
  // berhasil(sandi) dijalankan bila semua syarat terpenuhi.
  function pasangFormSandi(formEl, { cekDulu, berhasil }) {
    const input = formEl.elements.sandiBaru;
    const field = formEl.querySelector('[data-field-sandi]');

    function aturSyarat(nama, status) {
      const item = formEl.querySelector(`[data-req="${nama}"]`);
      item.classList.toggle('req--ok', status === 'ok');
      item.classList.toggle('req--error', status === 'error');
      item.querySelector('img').src = 'assets/img/' + IKON_SYARAT[status];
    }

    // Centang syarat yang terpenuhi. Saat dikirim, syarat yang belum terpenuhi jadi merah
    function perbarui(saatKirim) {
      const sandi = input.value;
      const hasil = cekSyarat(sandi);
      Object.keys(hasil).forEach((nama) => {
        let status = hasil[nama] ? 'ok' : 'todo';
        if (!hasil[nama] && saatKirim) status = 'error';
        aturSyarat(nama, status);
      });

      if (saatKirim && sandi === SANDI_DEFAULT) {
        tampilkanErrorField(field, 'Gunakan kata sandi yang berbeda dari sandi default.');
      } else {
        hapusErrorField(field);
      }
      return Object.values(hasil).every(Boolean);
    }

    input.addEventListener('input', () => perbarui(false));

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cekDulu && !cekDulu()) return;
      if (!perbarui(true)) {
        input.focus();
        return;
      }
      berhasil(input.value);
    });

    // State "sama dengan default" untuk link review
    function contohSamaDefault() {
      input.value = SANDI_DEFAULT;
      perbarui(true);
    }

    function kosongkan() {
      input.value = '';
      perbarui(false);
    }

    return { contohSamaDefault, kosongkan };
  }

  /* ---------- P2 Ganti kata sandi (+ state offline) ---------- */

  const formSandi = document.querySelector('[data-form-sandi]');
  const bannerOfflineSandi = formSandi.querySelector('[data-offline-banner]');
  const tombolSimpanSandi = document.querySelector('[data-sandi-simpan]');

  // State offline: banner + tombol "Coba lagi"
  function aturOfflineSandi(offline) {
    bannerOfflineSandi.hidden = !offline;
    tombolSimpanSandi.textContent = offline ? 'Coba lagi' : 'Simpan kata sandi';
  }

  const sandiP2 = pasangFormSandi(formSandi, {
    cekDulu() {
      if (!bannerOfflineSandi.hidden) simulasiOffline = false;   // "Coba lagi": cek koneksi asli
      aturOfflineSandi(sedangOffline());
      return !sedangOffline();
    },
    berhasil: () => pergiKe('cek-data'),
  });

  saatTampil['ganti-sandi'] = (state) => {
    if (state === 'sama-default') sandiP2.contohSamaDefault();
    aturOfflineSandi(sedangOffline());
  };

  /* ==========================================================================
     7. P3 CEK DATA DIRI + SHEET LAPOR
     ========================================================================== */

  const bannerLaporTerkirim = document.querySelector('[data-lapor-terkirim]');
  const linkAdaSalah = document.querySelector('[data-screen="cek-data"] [data-buka-lapor]');
  const tombolCekLanjut = document.querySelector('[data-cek-lanjut]');
  const sheetLapor = document.querySelector('[data-sheet-lapor]');
  const formLapor = document.querySelector('[data-form-lapor]');
  const hitungLapor = document.querySelector('[data-lapor-hitung]');
  const tombolKirimLapor = document.querySelector('[data-lapor-kirim]');

  // State "laporan terkirim": banner hijau, link disembunyikan, tombol jadi "Lanjut"
  function tandaiLaporTerkirim() {
    bannerLaporTerkirim.hidden = false;
    linkAdaSalah.hidden = true;
    tombolCekLanjut.textContent = 'Lanjut';
  }

  // Hitung karakter & aktifkan tombol kirim bila ada bagian yang dicentang
  function perbaruiLapor() {
    hitungLapor.textContent = `${formLapor.elements.isi.value.length}/200`;
    tombolKirimLapor.disabled = !formLapor.querySelector('[name="bagian"]:checked');
  }

  function bukaLapor(contohFigma) {
    formLapor.reset();
    if (contohFigma) {
      formLapor.elements.bagian[0].checked = true;
      formLapor.elements.isi.value = 'Dinda Aulia Putri';
    }
    perbaruiLapor();
    bukaSheet(sheetLapor);
  }

  formLapor.addEventListener('input', perbaruiLapor);

  document.querySelectorAll('[data-buka-lapor]').forEach((tombol) => {
    tombol.addEventListener('click', () => bukaLapor(false));
  });

  sheetLapor.addEventListener('close', () => {
    if (sheetLapor.returnValue !== 'kirim') return;
    if (layarAktif === 'cek-data') tandaiLaporTerkirim();
    else tampilkanSnackbar('Laporan terkirim');
  });

  saatTampil['cek-data'] = (state) => {
    if (state === 'terkirim') tandaiLaporTerkirim();
    if (state === 'lapor') bukaLapor(true);
  };

  /* ==========================================================================
     8. P4 FOTO PROFIL
     ========================================================================== */

  const uploader = document.querySelector('[data-uploader]');
  const placeholderUploader = document.querySelector('[data-uploader-placeholder]');
  const bannerFormat = document.querySelector('[data-foto-format]');
  const progresUnggah = document.querySelector('[data-unggah]');
  const barUnggah = document.querySelector('[data-unggah-bar]');
  const persenUnggah = document.querySelector('[data-unggah-persen]');
  const infoUnggah = document.querySelector('[data-unggah-info]');
  const pilihanFoto = document.querySelector('[data-foto-pilihan]');
  const pilihanInisial = document.querySelector('[data-pilihan-inisial]');
  const sheetKamera = document.querySelector('[data-sheet-kamera]');
  const tombolSimpanFoto = document.querySelector('[data-foto-simpan]');
  const tombolLewatiFoto = document.querySelector('[data-foto-lewati]');
  const tombolLanjutFoto = document.querySelector('[data-foto-lanjut]');
  let timerUnggah = null;

  function aturPersen(persen) {
    barUnggah.value = persen;
    barUnggah.textContent = persen + '%';
    persenUnggah.textContent = persen + '%';
  }

  // State "mengunggah": avatar abu + ikon gambar, progres, info, hanya tombol Lanjut
  function aturTampilanUnggah(aktif) {
    uploader.classList.toggle('avatar-uploader--photo', aktif);
    placeholderUploader.hidden = !aktif;
    progresUnggah.hidden = !aktif;
    infoUnggah.hidden = !aktif;
    pilihanFoto.hidden = aktif;
    tombolSimpanFoto.hidden = aktif;
    tombolLewatiFoto.hidden = aktif;
    tombolLanjutFoto.hidden = !aktif;
    if (aktif) uploader.querySelectorAll('[data-avatar-inisial], [data-avatar-foto]').forEach((el) => { el.hidden = true; });
    else perbaruiAvatar();
  }

  // Unggah tiruan: naik 10% tiap 250ms. Boleh ditinggal ke langkah berikutnya
  function mulaiUnggah(file) {
    clearInterval(timerUnggah);
    let persen = 0;
    aturPersen(persen);
    aturTampilanUnggah(true);
    timerUnggah = setInterval(() => {
      persen += 10;
      aturPersen(persen);
      if (persen < 100) return;
      clearInterval(timerUnggah);
      timerUnggah = null;
      pasangFoto(file);
      aturTampilanUnggah(false);
    }, 250);
  }

  function pilihFotoSetup(file) {
    bannerFormat.hidden = formatFotoBenar(file);
    if (bannerFormat.hidden) mulaiUnggah(file);
  }

  // Izin kamera ditolak: munculkan pilihan "Pakai inisial" dan sheet
  function kameraDitolak() {
    pilihanInisial.hidden = false;
    bukaSheet(sheetKamera);
  }

  async function statusIzinKamera() {
    try {
      const status = await navigator.permissions.query({ name: 'camera' });
      return status.state;
    } catch (e) {
      return 'prompt';   // browser tidak mendukung cek izin kamera
    }
  }

  function pakaiInisial() {
    pilihanInisial.hidden = false;
    pasangFoto(null);
  }

  document.querySelector('[data-ambil-foto]').addEventListener('click', async () => {
    tujuanFoto = 'setup';
    if (await statusIzinKamera() === 'denied') kameraDitolak();
    else inputKamera.click();
  });

  document.querySelector('[data-pilih-galeri]').addEventListener('click', () => {
    tujuanFoto = 'setup';
    inputGaleri.click();
  });

  document.querySelectorAll('[data-pakai-inisial]').forEach((tombol) => {
    tombol.addEventListener('click', pakaiInisial);
  });

  // Sheet kamera: "Buka Pengaturan" mencoba kamera lagi, "Pakai inisial" memakai huruf awal
  sheetKamera.addEventListener('close', () => {
    if (sheetKamera.returnValue === 'inisial') pakaiInisial();
    if (sheetKamera.returnValue === 'pengaturan') inputKamera.click();
  });

  tombolSimpanFoto.addEventListener('click', () => pergiKe('izin-notifikasi'));

  saatTampil['foto-profil'] = (state) => {
    bannerFormat.hidden = state !== 'format';
    if (!timerUnggah) aturTampilanUnggah(false);
    if (state === 'mengunggah' && !timerUnggah) {
      aturTampilanUnggah(true);
      aturPersen(60);
    }
    if (state === 'izin-ditolak') kameraDitolak();
  };

  /* ==========================================================================
     9. P5 IZIN NOTIFIKASI & P6 SELESAI
     ========================================================================== */

  const tombolNotif = document.querySelector('[data-notif-aktif]');
  const tetapMasuk = document.querySelector('[data-tetap-masuk]');

  // Minta izin notifikasi browser; apa pun jawabannya, lanjut ke Selesai
  tombolNotif.addEventListener('click', async () => {
    tombolNotif.disabled = true;
    try {
      if ('Notification' in window) await Notification.requestPermission();
    } catch (e) { /* browser menolak permintaan: tetap lanjut */ }
    tombolNotif.disabled = false;
    pergiKe('selesai');
  });

  // "Tetap masuk di HP ini" → buka app.html lagi langsung ke Beranda
  document.querySelector('[data-masuk-beranda]').addEventListener('click', () => {
    simpan(SESI_STORAGE, tetapMasuk.checked ? '1' : null);
    pergiKe('beranda');
  });

  /* ==========================================================================
     10. A6 PROFIL & UBAH KONTAK
     ========================================================================== */

  const layarProfil = document.querySelector('[data-screen="profil"]');
  const skeletonProfil = document.querySelector('[data-profil-memuat]');
  const isiProfil = document.querySelector('[data-profil-isi]');
  const bannerOfflineProfil = layarProfil.querySelector('[data-offline-banner]');
  const bannerFotoGagal = document.querySelector('[data-foto-gagal]');
  const bannerFotoBerhasil = document.querySelector('[data-foto-berhasil]');

  function isiDataProfil() {
    const data = PROFIL[peran];
    layarProfil.querySelectorAll('[data-akun]').forEach((el) => { el.textContent = data[el.dataset.akun]; });
    layarProfil.querySelectorAll('[data-peran]').forEach((el) => { el.hidden = el.dataset.peran !== peran; });
  }

  // Offline: banner hitam, tombol ubah data dinonaktifkan
  function aturOfflineProfil() {
    const offline = sedangOffline();
    bannerOfflineProfil.hidden = !offline;
    layarProfil.querySelectorAll('[data-butuh-online]').forEach((tombol) => { tombol.disabled = offline; });
  }

  function aturMemuat(memuat) {
    skeletonProfil.hidden = !memuat;
    isiProfil.hidden = memuat;
  }

  function selesaiMemuat() {
    profilDimuat = true;
    if (layarAktif === 'profil') aturMemuat(false);
  }

  // Ganti foto dari Profil: format salah atau offline → banner kuning, berhasil → banner hijau
  function unggahFotoProfil(file) {
    bannerFotoGagal.hidden = true;
    bannerFotoBerhasil.hidden = true;
    if (!formatFotoBenar(file) || sedangOffline()) {
      bannerFotoGagal.hidden = false;
      return;
    }
    setTimeout(() => {
      pasangFoto(file);
      bannerFotoBerhasil.hidden = false;
    }, 800);
  }

  document.querySelector('[data-ubah-foto]').addEventListener('click', () => {
    tujuanFoto = 'profil';
    inputGaleri.click();
  });

  document.querySelectorAll('[data-tutup-alert]').forEach((tombol) => {
    tombol.addEventListener('click', () => { tombol.closest('.alert').hidden = true; });
  });

  document.querySelector('[data-keluar]').addEventListener('click', () => {
    simpan(SESI_STORAGE, null);
    profilDimuat = false;
    berandaDimuat = false;
    pergiKe('masuk');
  });

  saatTampil.profil = (state) => {
    if (state === 'siswa' || state === 'guru') peran = state;
    isiDataProfil();
    aturOfflineProfil();
    bannerFotoGagal.hidden = state !== 'foto-gagal';
    bannerFotoBerhasil.hidden = state !== 'foto-berhasil';

    const memuat = state === 'memuat' || !profilDimuat;
    aturMemuat(memuat);
    if (memuat && state !== 'memuat') setTimeout(selesaiMemuat, LAMA_MEMUAT_MS);

    if (state === 'tersimpan') snackbarBerikut = 'Kontak tersimpan';
    if (snackbarBerikut) {
      tampilkanSnackbar(snackbarBerikut);
      snackbarBerikut = null;
    }
  };

  /* ---------- Ubah kontak ---------- */

  const formKontak = document.querySelector('[data-form-kontak]');
  const fieldEmail = document.querySelector('[data-field-email]');
  const fieldHp = document.querySelector('[data-field-hp]');
  const inputEmail = formKontak.elements.email;
  const inputHp = formKontak.elements.hp;

  function emailAkunLain() {
    return EMAIL_TERPAKAI.find((email) => email !== PROFIL[peran].email);
  }

  formKontak.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = PROFIL[peran];
    const email = inputEmail.value.trim().toLowerCase();
    hapusErrorField(fieldEmail);
    hapusErrorField(fieldHp);

    if (!email || !inputEmail.checkValidity()) {
      tampilkanErrorField(fieldEmail, PESAN_EMAIL_SALAH);
      inputEmail.focus();
      return;
    }
    if (email !== data.email && EMAIL_TERPAKAI.includes(email)) {
      tampilkanErrorField(fieldEmail, 'Email ini sudah dipakai akun lain.');
      inputEmail.focus();
      return;
    }
    if (inputHp.value.replace(/\D/g, '').length < 10) {
      tampilkanErrorField(fieldHp, 'Masukkan nomor HP yang benar.');
      inputHp.focus();
      return;
    }

    data.email = email;
    data.hp = inputHp.value.trim();
    snackbarBerikut = 'Kontak tersimpan';
    pergiKe('profil');
  });

  inputEmail.addEventListener('input', () => hapusErrorField(fieldEmail));
  inputHp.addEventListener('input', () => hapusErrorField(fieldHp));

  saatTampil['ubah-kontak'] = (state) => {
    const data = PROFIL[peran];
    inputEmail.value = state === 'gagal' ? emailAkunLain() : data.email;
    inputHp.value = data.hp;
    hapusErrorField(fieldEmail);
    hapusErrorField(fieldHp);
    if (state === 'gagal') tampilkanErrorField(fieldEmail, 'Email ini sudah dipakai akun lain.');
  };

  /* ==========================================================================
     11. RESET PASSWORD
     ========================================================================== */

  /* ---------- Email ---------- */

  const formResetEmail = document.querySelector('[data-form-reset-email]');
  const fieldResetEmail = document.querySelector('[data-field-reset-email]');
  const inputResetEmail = formResetEmail.elements.email;
  let emailReset = '';

  formResetEmail.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = inputResetEmail.value.trim();
    hapusErrorField(fieldResetEmail);
    if (!email || !inputResetEmail.checkValidity()) {
      tampilkanErrorField(fieldResetEmail, PESAN_EMAIL_SALAH);
      inputResetEmail.focus();
      return;
    }
    emailReset = email.toLowerCase();
    kirimKodeOtp();
    pergiKe('reset-otp');
  });

  inputResetEmail.addEventListener('input', () => hapusErrorField(fieldResetEmail));

  // Isi otomatis dari kolom Masuk bila yang diketik di sana sebuah email
  saatTampil['reset-email'] = () => {
    const identitas = inputIdentitas.value.trim();
    if (!inputResetEmail.value && identitas.includes('@')) inputResetEmail.value = identitas;
  };

  /* ---------- Kode OTP: kotak aktif berjalan dari kiri ke kanan ---------- */

  const formOtp = document.querySelector('[data-form-otp]');
  const grupOtp = document.querySelector('[data-otp]');
  const kotakOtp = [...document.querySelectorAll('[data-otp-input]')];
  const errorOtp = document.querySelector('[data-otp-error]');
  const errorOtpTeks = document.querySelector('[data-otp-error-teks]');
  const timerOtpTeks = document.querySelector('[data-otp-timer]');
  const tombolKirimUlang = document.querySelector('[data-otp-kirim-ulang]');
  let otpSampai = 0;        // waktu habis (ms); 0 = belum pernah dikirim
  let timerOtp = null;

  function kotakKosongPertama() {
    return kotakOtp.find((kotak) => !kotak.value);
  }

  // Kotak aktif = kotak kosong paling kiri. Semua terisi → tidak ada kotak aktif
  function majukanFokus() {
    const kosong = kotakKosongPertama();
    if (kosong) kosong.focus();
    else document.activeElement.blur();
  }

  // Isi beberapa angka sekaligus (tempel atau isi otomatis kode dari HP)
  function isiMulaiDari(nomor, angka) {
    [...angka].forEach((digit, i) => {
      if (kotakOtp[nomor + i]) kotakOtp[nomor + i].value = digit;
    });
  }

  function kosongkanOtp() {
    kotakOtp.forEach((kotak) => { kotak.value = ''; });
  }

  function tampilkanErrorOtp(pesan) {
    grupOtp.classList.add('otp--error');
    kotakOtp.forEach((kotak) => kotak.setAttribute('aria-invalid', 'true'));
    errorOtpTeks.textContent = pesan;
    errorOtp.hidden = false;
  }

  function hapusErrorOtp() {
    grupOtp.classList.remove('otp--error');
    kotakOtp.forEach((kotak) => kotak.removeAttribute('aria-invalid'));
    errorOtp.hidden = true;
  }

  kotakOtp.forEach((kotak, nomor) => {
    kotak.addEventListener('input', () => {
      const angka = kotak.value.replace(/\D/g, '');
      kotak.value = '';
      // Angka selalu masuk ke kotak kosong paling kiri, lalu kotak aktif pindah ke kanan
      const awal = Math.min(nomor, kotakOtp.indexOf(kotakKosongPertama()));
      isiMulaiDari(awal, angka);
      hapusErrorOtp();
      if (angka) majukanFokus();
    });

    kotak.addEventListener('keydown', (e) => {
      // Hapus di kotak kosong → mundur dan hapus angka sebelumnya
      if (e.key === 'Backspace' && !kotak.value && nomor > 0) {
        e.preventDefault();
        kotakOtp[nomor - 1].value = '';
        kotakOtp[nomor - 1].focus();
      }
      if (e.key === 'ArrowLeft' && nomor > 0) {
        e.preventDefault();
        kotakOtp[nomor - 1].focus();
      }
      if (e.key === 'ArrowRight' && kotak.value && nomor < kotakOtp.length - 1) {
        e.preventDefault();
        kotakOtp[nomor + 1].focus();
      }
    });

    // Klik kotak di kanan kotak kosong → tetap mulai dari kotak kosong paling kiri
    kotak.addEventListener('focus', () => {
      const kosong = kotakKosongPertama();
      if (kosong && kotakOtp.indexOf(kosong) < nomor) kosong.focus();
      else kotak.select();
    });
  });

  /* ---------- Timer 02:00 → "Kirim Ulang" ---------- */

  function formatSisa(ms) {
    const detik = Math.ceil(ms / 1000);
    const menit = Math.floor(detik / 60);
    return String(menit).padStart(2, '0') + ':' + String(detik % 60).padStart(2, '0');
  }

  // Waktu habis (00:00) → timer diganti tombol Kirim Ulang
  function perbaruiTimerOtp() {
    const sisa = otpSampai - Date.now();
    const habis = sisa <= 0;
    timerOtpTeks.hidden = habis;
    tombolKirimUlang.hidden = !habis;
    if (habis) {
      clearInterval(timerOtp);
      timerOtp = null;
      return;
    }
    timerOtpTeks.textContent = formatSisa(sisa);
  }

  function jalankanTimerOtp() {
    clearInterval(timerOtp);
    perbaruiTimerOtp();
    if (otpSampai > Date.now()) timerOtp = setInterval(perbaruiTimerOtp, 250);
  }

  // Kirim kode (tiruan): kotak dikosongkan, timer mulai dari 02:00
  function kirimKodeOtp() {
    kosongkanOtp();
    hapusErrorOtp();
    otpSampai = Date.now() + LAMA_OTP_MS;
    jalankanTimerOtp();
  }

  tombolKirimUlang.addEventListener('click', () => {
    kirimKodeOtp();
    kotakOtp[0].focus();
    tampilkanSnackbar('Kode baru dikirim ke email.');
  });

  formOtp.addEventListener('submit', (e) => {
    e.preventDefault();
    const kode = kotakOtp.map((kotak) => kotak.value).join('');
    if (kode.length < kotakOtp.length) {
      tampilkanErrorOtp('Lengkapi 4 angka kode OTP dari email.');
      majukanFokus();
      return;
    }
    if (kode !== KODE_OTP) {
      tampilkanErrorOtp('Kode OTP salah. Ketik ulang kode dari email.');
      kosongkanOtp();
      kotakOtp[0].focus();
      return;
    }
    pergiKe('reset-sandi');
  });

  saatTampil['reset-otp'] = (state) => {
    if (state === 'kirim-ulang') {
      kosongkanOtp();
      hapusErrorOtp();
      otpSampai = Date.now();            // waktu sudah habis
    }
    if (!otpSampai) kirimKodeOtp();      // dibuka langsung lewat link review
    jalankanTimerOtp();
    majukanFokus();
  };

  /* ---------- Kata sandi baru ---------- */

  const sandiReset = pasangFormSandi(document.querySelector('[data-form-reset-sandi]'), {
    berhasil(sandi) {
      // Sandi akun contoh ikut berubah (selama halaman belum dimuat ulang)
      const akun = AKUN_CONTOH.find((item) => item.identitas === emailReset);
      if (akun) akun.sandi = sandi;

      // Reset berhasil membuka kunci form Masuk
      simpan(KUNCI_STORAGE, null);
      jumlahSalah = 0;
      kembaliNormal();
      if (emailReset) inputIdentitas.value = emailReset;
      inputSandi.value = '';

      sandiReset.kosongkan();
      otpSampai = 0;
      pesanMasukBerikut = ['Kata sandi berhasil diubah', 'Masuk dengan kata sandi barumu.'];
      pergiKe('masuk');
    },
  });

  saatTampil['reset-sandi'] = (state) => {
    if (state === 'sama-default') sandiReset.contohSamaDefault();
  };

  /* ==========================================================================
     12. BERANDA SISWA & NILAI KEHADIRAN
     ========================================================================== */

  // Ukuran batang grafik dari data-persen: --persen (lebar/posisi) dan --rasio (tinggi histogram)
  document.querySelectorAll('[data-persen]').forEach((el) => {
    const persen = Number(el.dataset.persen);
    el.style.setProperty('--persen', persen + '%');
    el.style.setProperty('--rasio', String(persen / 100));
  });

  /* ---------- Beranda: memuat, kosong, carousel ---------- */

  const layarBeranda = document.querySelector('[data-screen="beranda"]');
  const skeletonBeranda = layarBeranda.querySelector('[data-beranda-memuat]');
  const isiBeranda = layarBeranda.querySelector('[data-beranda-isi]');
  const tanggalBeranda = layarBeranda.querySelector('[data-tanggal-beranda]');
  const carouselPelajaran = layarBeranda.querySelector('[data-carousel]');
  const titikCarousel = layarBeranda.querySelectorAll('[data-carousel-dots] > *');

  // Kosong: hari libur dan semua tugas sudah dikumpulkan (frame "dashboard siswa / 360 / kosong")
  function aturKosongBeranda(kosong) {
    tanggalBeranda.textContent = kosong ? 'Sabtu, 5 Desember' : 'Jumat, 4 Desember';
    layarBeranda.querySelectorAll('[data-ada-isi]').forEach((el) => { el.hidden = kosong; });
    layarBeranda.querySelectorAll('[data-kosong]').forEach((el) => { el.hidden = !kosong; });
  }

  function aturMemuatBeranda(memuat) {
    skeletonBeranda.hidden = !memuat;
    isiBeranda.hidden = memuat;
  }

  // Titik aktif = kartu yang paling dekat ke tepi kiri carousel
  function perbaruiTitikCarousel() {
    const kartu = carouselPelajaran.querySelector('[data-carousel-item]');
    const jarak = parseFloat(getComputedStyle(kartu.parentElement).columnGap) || 0;
    const langkah = kartu.offsetWidth + jarak;
    const diUjung = carouselPelajaran.scrollLeft >= carouselPelajaran.scrollWidth - carouselPelajaran.clientWidth - 1;
    let aktif = langkah > 0 ? Math.round(carouselPelajaran.scrollLeft / langkah) : 0;
    if (diUjung && carouselPelajaran.scrollLeft > 0) aktif = titikCarousel.length - 1;
    titikCarousel.forEach((titik, i) => {
      titik.classList.toggle('carousel-indicator__dot--active', i === Math.min(aktif, titikCarousel.length - 1));
    });
  }

  carouselPelajaran.addEventListener('scroll', perbaruiTitikCarousel, { passive: true });

  saatTampil.beranda = (state) => {
    aturKosongBeranda(state === 'kosong');

    const memuat = state === 'memuat' || !berandaDimuat;
    aturMemuatBeranda(memuat);
    if (memuat && state !== 'memuat') {
      setTimeout(() => {
        berandaDimuat = true;
        if (layarAktif === 'beranda') aturMemuatBeranda(false);
      }, LAMA_MEMUAT_MS);
    }

    carouselPelajaran.scrollLeft = 0;
    perbaruiTitikCarousel();
  };

  /* ---------- Nilai & kehadiran: Segmented Nilai / Kehadiran ---------- */

  // Tablist (Segmented & Tabs garis bawah): klik atau panah kiri/kanan memilih tab.
  // Tanpa saatPilih, panel [data-panel] yang sesuai langsung ditampilkan.
  function pasangTab(layar, saatPilih) {
    const daftarTab = [...layar.querySelectorAll('[role="tab"][data-tab]')];

    function pilih(nama, fokus) {
      daftarTab.forEach((tab) => {
        const aktif = tab.dataset.tab === nama;
        tab.setAttribute('aria-selected', String(aktif));
        tab.tabIndex = aktif ? 0 : -1;
        if (aktif && fokus) tab.focus();
      });
      if (saatPilih) saatPilih(nama);
      else layar.querySelectorAll('[data-panel]').forEach((panel) => { panel.hidden = panel.dataset.panel !== nama; });
    }

    daftarTab.forEach((tab, i) => {
      tab.addEventListener('click', () => pilih(tab.dataset.tab));

      // Panah kiri/kanan pindah tab (pola tablist)
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const geser = e.key === 'ArrowRight' ? 1 : -1;
        pilih(daftarTab[(i + geser + daftarTab.length) % daftarTab.length].dataset.tab, true);
      });
    });

    return pilih;
  }

  const pilihTabNilai = pasangTab(document.querySelector('[data-screen="nilai-kehadiran"]'));

  saatTampil['nilai-kehadiran'] = (state) => {
    pilihTabNilai(state === 'kehadiran' ? 'kehadiran' : 'nilai');
  };

  /* ==========================================================================
     13. TUGAS, DETAIL TUGAS, KUMPULKAN, KUIS, HASIL & PEMBAHASAN
     ========================================================================== */

  // Buat elemen dengan kelas dan teks (isi dari data, tanpa innerHTML)
  function buatEl(tag, kelas, teks) {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks !== undefined) el.textContent = teks;
    return el;
  }

  // Layar dengan beberapa blok [data-varian]: tampilkan satu sesuai state, selain itu blok bawaan
  function pilihVarian(layar, state, bawaan) {
    const ada = layar.querySelector(`[data-varian="${state}"]`);
    const varian = ada ? state : bawaan;
    layar.querySelectorAll('[data-varian]').forEach((blok) => { blok.hidden = blok.dataset.varian !== varian; });
    return varian;
  }

  /* ---------- Tugas: tab Aktif / Selesai / Terlambat, memuat, kosong, offline ---------- */

  const layarTugas = document.querySelector('[data-screen="tugas"]');
  const skeletonTugas = layarTugas.querySelector('[data-tugas-memuat]');
  const panelTugas = layarTugas.querySelectorAll('[data-panel]');
  let tabTugas = 'aktif';
  let tugasMemuat = false;
  let tugasDimuat = false;

  function perbaruiPanelTugas() {
    skeletonTugas.hidden = !tugasMemuat;
    panelTugas.forEach((panel) => { panel.hidden = tugasMemuat || panel.dataset.panel !== tabTugas; });
  }

  const pilihTabTugas = pasangTab(layarTugas, (nama) => {
    tabTugas = nama;
    perbaruiPanelTugas();
  });

  // Kosong (frame B8-3): tab Aktif tanpa tugas
  function aturKosongTugas(kosong) {
    layarTugas.querySelectorAll('[data-ada-isi]').forEach((el) => { el.hidden = kosong; });
    layarTugas.querySelectorAll('[data-kosong]').forEach((el) => { el.hidden = !kosong; });
  }

  // Offline (frame B8-5): banner offline, hanya tugas yang sudah tersimpan di HP
  function aturOfflineTugas(offline) {
    layarTugas.querySelector('[data-tugas-offline]').hidden = !offline;
    layarTugas.querySelector('[data-tugas-tenggat]').hidden = offline;
    layarTugas.querySelectorAll('[data-perlu-online]').forEach((el) => { el.hidden = offline; });
  }

  layarTugas.querySelector('[data-pilih-tab]').addEventListener('click', (e) => {
    pilihTabTugas(e.currentTarget.dataset.pilihTab, true);
  });

  saatTampil.tugas = (state) => {
    const kosong = state === 'kosong';
    aturKosongTugas(kosong);
    if (!kosong) aturOfflineTugas(sedangOffline());

    tugasMemuat = state === 'memuat' || !tugasDimuat;
    pilihTabTugas(state === 'selesai' || state === 'terlambat' ? state : 'aktif');
    if (tugasMemuat && state !== 'memuat') {
      setTimeout(() => {
        tugasDimuat = true;
        tugasMemuat = false;
        if (layarAktif === 'tugas') perbaruiPanelTugas();
      }, LAMA_MEMUAT_MS);
    }
  };

  /* ---------- Detail tugas: belum, tenggat-dekat, terlambat, dikumpulkan, dinilai, terkirim ---------- */

  const layarDetailTugas = document.querySelector('[data-screen="detail-tugas"]');

  saatTampil['detail-tugas'] = (state) => {
    const varian = pilihVarian(layarDetailTugas, state, 'belum');
    if (varian === 'terkirim') tampilkanSnackbar('Tugas terkirim ke Pak Yoga.');
  };

  /* ---------- Kumpulkan tugas: hapus file, hitung karakter, kirim ---------- */

  const layarKumpulkan = document.querySelector('[data-screen="kumpulkan"]');
  const formKumpulkan = layarKumpulkan.querySelector('[data-form-kumpulkan]');
  const daftarUnggahan = formKumpulkan.querySelector('.upload-list');
  const unggahanAwal = [...daftarUnggahan.children];

  // Hitungan karakter "27/500" di bawah Text Area
  function perbaruiHitungan(textarea) {
    const teks = textarea.closest('.form-field').querySelector('[data-hitung-teks]');
    teks.textContent = textarea.value.length + '/' + textarea.maxLength;
  }

  layarKumpulkan.querySelectorAll('[data-hitung-sumber]').forEach((textarea) => {
    textarea.addEventListener('input', () => perbaruiHitungan(textarea));
  });

  // Tombol sampah / batal: hapus baris, fokus pindah ke baris berikutnya atau ke catatan
  daftarUnggahan.addEventListener('click', (e) => {
    const tombol = e.target.closest('[data-hapus-unggahan]');
    if (!tombol) return;
    const baris = tombol.closest('[data-unggahan]');
    const tetangga = baris.nextElementSibling || baris.previousElementSibling;
    baris.remove();
    if (tetangga) tetangga.querySelector('[data-hapus-unggahan]').focus();
    else formKumpulkan.querySelector('textarea').focus();
  });

  layarKumpulkan.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      pergiKe('detail-tugas/terkirim');
    });
  });

  saatTampil.kumpulkan = (state) => {
    pilihVarian(layarKumpulkan, state, 'kirim');
    layarKumpulkan.querySelectorAll('form').forEach((form) => form.reset());
    daftarUnggahan.replaceChildren(...unggahanAwal);
    layarKumpulkan.querySelectorAll('[data-hitung-sumber]').forEach(perbaruiHitungan);
  };

  /* ---------- Data kuis "Kuis parabola" (soal 3, 4, 8, 10 dari frame Figma; soal lain contoh) ---------- */

  const HURUF = ['A', 'B', 'C', 'D'];
  const KUIS = {
    menit: 20,
    // Jawaban di hasil kuis (frame B12-1: 8 benar · 2 salah, soal 4 salah)
    jawabanHasil: [0, 0, 0, 1, 1, 0, 1, 0, 3, 0],
    soal: [
      {
        topik: 'Bentuk umum fungsi kuadrat',
        teks: 'Bentuk umum fungsi kuadrat adalah …',
        opsi: ['f(x) = ax² + bx + c, a ≠ 0', 'f(x) = ax + b', 'f(x) = a/x + b', 'f(x) = ax³ + bx'],
        kunci: 0,
        bahas: ['Fungsi kuadrat punya pangkat tertinggi 2.', 'Bentuknya f(x) = ax² + bx + c dengan a ≠ 0.'],
      },
      {
        topik: 'Membaca grafik parabola',
        teks: 'Perhatikan grafik fungsi kuadrat berikut. Titik puncak grafik tersebut adalah …',
        gambar: true,
        opsi: ['(1, −4)', '(−1, 0)', '(3, 0)', '(0, −3)'],
        kunci: 0,
        bahas: ['Titik puncak adalah titik terendah grafik.', 'Titik terendah ada di x = 1 dan y = −4.', 'Jadi titik puncaknya (1, −4).'],
      },
      {
        topik: 'Titik puncak',
        teks: 'Titik puncak grafik f(x) = x² − 4x + 3 adalah …',
        opsi: ['(2, −1)', '(−2, 3)', '(2, 3)', '(4, 3)'],
        kunci: 0,
        bahas: ['Absis puncak: x = −b/2a = 4/2 = 2.', 'f(2) = 4 − 8 + 3 = −1.', 'Jadi titik puncaknya (2, −1).'],
      },
      {
        topik: 'Sumbu simetri',
        teks: 'Sumbu simetri grafik f(x) = 2x² + 8x − 1 adalah …',
        opsi: ['x = −2', 'x = 2', 'x = −4', 'x = 4'],
        kunci: 0,
        bahas: ['Sumbu simetri: x = −b/2a.', 'Untuk f(x) = 2x² + 8x − 1, a = 2 dan b = 8.', 'Jadi x = −8/4 = −2.'],
      },
      {
        topik: 'Titik potong sumbu y',
        teks: 'Grafik f(x) = x² + 3x − 10 memotong sumbu y di titik …',
        opsi: ['(0, 10)', '(0, −10)', '(−10, 0)', '(0, 3)'],
        kunci: 1,
        bahas: ['Titik potong sumbu y didapat saat x = 0.', 'f(0) = −10, jadi titiknya (0, −10).'],
      },
      {
        topik: 'Arah parabola',
        teks: 'Grafik f(x) = −2x² + 4x + 1 terbuka ke …',
        opsi: ['Bawah', 'Atas', 'Kanan', 'Kiri'],
        kunci: 0,
        bahas: ['Nilai a = −2, negatif.', 'Jadi parabola terbuka ke bawah.'],
      },
      {
        topik: 'Akar persamaan kuadrat',
        teks: 'Akar-akar persamaan x² − 5x + 6 = 0 adalah …',
        opsi: ['x = −2 dan x = −3', 'x = 1 dan x = 6', 'x = 2 dan x = 3', 'x = −1 dan x = 6'],
        kunci: 2,
        bahas: ['Faktorkan: x² − 5x + 6 = (x − 2)(x − 3).', 'Jadi x = 2 dan x = 3.'],
      },
      {
        topik: 'Nilai minimum',
        teks: 'Nilai minimum f(x) = x² − 6x + 5 adalah …',
        opsi: ['−4', '5', '3', '−9'],
        kunci: 0,
        bahas: ['Absis puncak: x = 6/2 = 3.', 'f(3) = 9 − 18 + 5 = −4.', 'Jadi nilai minimumnya −4.'],
      },
      {
        topik: 'Diskriminan',
        teks: 'Diskriminan persamaan x² + 4x + 4 = 0 adalah …',
        opsi: ['4', '8', '16', '0'],
        kunci: 3,
        bahas: ['D = b² − 4ac = 16 − 16 = 0.'],
      },
      {
        topik: 'Titik potong sumbu x',
        teks: 'Grafik f(x) = −x² + 2x + 8 memotong sumbu x di titik …',
        opsi: ['(−2, 0) dan (4, 0)', '(2, 0) dan (−4, 0)', '(0, 8) dan (4, 0)', '(−2, 0) dan (0, 8)'],
        kunci: 0,
        bahas: ['Saat memotong sumbu x, f(x) = 0.', 'x² − 2x − 8 = 0, jadi (x + 2)(x − 4) = 0.', 'Jadi titiknya (−2, 0) dan (4, 0).'],
      },
    ],
  };

  // Keadaan review #kuis/<state>: nomor soal (mulai 0), soal yang sudah dijawab, sisa waktu (detik)
  const CONTOH_KUIS = {
    soal: { nomor: 2, dijawab: [0, 1], sisa: 14 * 60 + 32 },
    gambar: { nomor: 1, dijawab: [0], sisa: 17 * 60 + 5 },
    dijawab: { nomor: 2, dijawab: [0, 1, 2], sisa: 13 * 60 + 50 },
    terakhir: { nomor: 9, dijawab: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], sisa: 6 * 60 + 12 },
    'belum-semua': { nomor: 9, dijawab: [0, 1, 2, 3, 4, 5, 7, 8, 9], sisa: 6 * 60 + 12 },
    daftar: { nomor: 2, dijawab: [0, 1], sisa: 14 * 60 + 32 },
    kumpulkan: { nomor: 9, dijawab: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], sisa: 6 * 60 + 12 },
    'waktu-habis': { nomor: 7, dijawab: [0, 1, 2, 3, 4, 5, 6, 8], sisa: 0 },
    offline: { nomor: 2, dijawab: [0, 1, 2], sisa: 4 * 60 + 50 },
  };
  const BATAS_WASPADA_DETIK = 5 * 60;      // sisa < 5 menit → badge waktu kuning

  /* ---------- Kerjakan kuis ---------- */

  const layarKuis = document.querySelector('[data-screen="kuis"]');
  const elKuis = {
    habis: layarKuis.querySelector('[data-kuis-habis]'),
    offline: layarKuis.querySelector('[data-kuis-offline]'),
    posisi: layarKuis.querySelector('[data-kuis-posisi]'),
    dijawab: layarKuis.querySelector('[data-kuis-dijawab]'),
    progres: layarKuis.querySelector('[data-kuis-progres]'),
    timer: layarKuis.querySelector('[data-kuis-timer]'),
    timerIkon: layarKuis.querySelector('[data-kuis-timer-ikon]'),
    timerTeks: layarKuis.querySelector('[data-kuis-timer-teks]'),
    soal: layarKuis.querySelector('[data-kuis-soal]'),
    gambar: layarKuis.querySelector('[data-kuis-gambar]'),
    opsi: [...layarKuis.querySelectorAll('[data-kuis-opsi] .option__input')],
    opsiTeks: [...layarKuis.querySelectorAll('[data-kuis-opsi-teks]')],
    alasan: layarKuis.querySelector('[data-kuis-alasan]'),
    alasanJudul: layarKuis.querySelector('[data-kuis-alasan-judul]'),
    alasanTeks: layarKuis.querySelector('[data-kuis-alasan-teks]'),
    utama: layarKuis.querySelector('[data-kuis-utama]'),
    sebelumnya: layarKuis.querySelector('[data-kuis-sebelumnya]'),
  };
  const sheetDaftarSoal = document.querySelector('[data-sheet-daftar-soal]');
  const sheetKumpulKuis = document.querySelector('[data-sheet-kumpul-kuis]');

  const kuis = { nomor: 0, jawaban: [], sisa: 0, selesai: false, timer: null };

  // 872 detik → "14.32"
  function formatWaktu(detik) {
    return String(Math.floor(detik / 60)).padStart(2, '0') + '.' + String(detik % 60).padStart(2, '0');
  }

  // [7, 9] → "7 dan 9"; [5, 7, 9] → "5, 7, dan 9"
  function gabungNomor(daftar) {
    if (daftar.length < 3) return daftar.join(' dan ');
    return daftar.slice(0, -1).join(', ') + ', dan ' + daftar[daftar.length - 1];
  }

  function jumlahDijawab() {
    return kuis.jawaban.filter((j) => j !== null).length;
  }

  function soalBelumDijawab() {
    return kuis.jawaban.map((j, i) => (j === null ? i + 1 : null)).filter((n) => n !== null);
  }

  // Badge waktu: abu (normal), kuning (< 5 menit), merah (habis)
  function perbaruiTimerKuis() {
    let nada = 'neutral';
    let ikon = 'icon-badge-clock.svg';
    if (kuis.selesai) {
      nada = 'danger';
      ikon = 'icon-badge-clock-danger.svg';
    } else if (kuis.sisa < BATAS_WASPADA_DETIK) {
      nada = 'warning';
      ikon = 'icon-badge-clock-warning.svg';
    }
    elKuis.timer.className = 'badge badge--' + nada;
    elKuis.timerIkon.src = 'assets/img/' + ikon;
    elKuis.timerTeks.textContent = kuis.selesai ? 'Waktu habis' : 'Sisa ' + formatWaktu(kuis.sisa);
  }

  // Action Bar: Berikutnya/Sebelumnya, Kumpulkan jawaban di soal terakhir, Lihat hasil saat waktu habis
  function perbaruiAksiKuis() {
    const terakhir = kuis.nomor === KUIS.soal.length - 1;
    const belum = soalBelumDijawab();
    const tertahan = terakhir && !kuis.selesai && belum.length > 0;

    elKuis.alasan.hidden = !tertahan;
    if (tertahan) {
      elKuis.alasanJudul.textContent = belum.length + ' soal belum dijawab';
      elKuis.alasanTeks.textContent = 'Jawab soal ' + gabungNomor(belum) + ' dulu, lalu kumpulkan.';
    }

    if (kuis.selesai) elKuis.utama.textContent = 'Lihat hasil';
    else elKuis.utama.textContent = terakhir ? 'Kumpulkan jawaban' : 'Berikutnya';
    elKuis.utama.disabled = tertahan;
    if (tertahan) elKuis.utama.setAttribute('aria-describedby', 'kuis-alasan');
    else elKuis.utama.removeAttribute('aria-describedby');

    elKuis.sebelumnya.hidden = kuis.selesai || tertahan || kuis.nomor === 0;
  }

  function tampilkanSoal() {
    const soal = KUIS.soal[kuis.nomor];
    const dijawab = jumlahDijawab();

    elKuis.posisi.textContent = 'Soal ' + (kuis.nomor + 1) + ' dari ' + KUIS.soal.length;
    elKuis.dijawab.textContent = dijawab + ' dijawab';
    elKuis.progres.value = dijawab;
    elKuis.progres.textContent = Math.round((dijawab / KUIS.soal.length) * 100) + '%';
    elKuis.soal.textContent = soal.teks;
    elKuis.gambar.hidden = !soal.gambar;
    elKuis.opsi.forEach((input, i) => {
      input.checked = kuis.jawaban[kuis.nomor] === i;
      input.disabled = kuis.selesai;
      elKuis.opsiTeks[i].textContent = soal.opsi[i];
    });
    elKuis.habis.hidden = !kuis.selesai;
    elKuis.offline.hidden = kuis.selesai || !sedangOffline();
    perbaruiTimerKuis();
    perbaruiAksiKuis();
  }

  function pindahSoal(nomor) {
    kuis.nomor = nomor;
    tampilkanSoal();
    window.scrollTo(0, 0);
  }

  function hentikanTimerKuis() {
    clearInterval(kuis.timer);
    kuis.timer = null;
  }

  function waktuKuisHabis() {
    hentikanTimerKuis();
    kuis.selesai = true;
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
    tampilkanSoal();
  }

  // Hitung mundur selama layar kuis tampil
  function jalankanTimerKuis() {
    hentikanTimerKuis();
    if (kuis.selesai) return;
    kuis.timer = setInterval(() => {
      if (layarAktif !== 'kuis') {
        hentikanTimerKuis();
        return;
      }
      kuis.sisa -= 1;
      if (kuis.sisa <= 0) waktuKuisHabis();
      else perbaruiTimerKuis();
    }, 1000);
  }

  // Pilih jawaban: langsung tersimpan
  elKuis.opsi.forEach((input, i) => {
    input.addEventListener('change', () => {
      kuis.jawaban[kuis.nomor] = i;
      elKuis.dijawab.textContent = jumlahDijawab() + ' dijawab';
      elKuis.progres.value = jumlahDijawab();
      elKuis.progres.textContent = Math.round((jumlahDijawab() / KUIS.soal.length) * 100) + '%';
      perbaruiAksiKuis();
    });
  });

  elKuis.sebelumnya.addEventListener('click', () => pindahSoal(kuis.nomor - 1));

  elKuis.utama.addEventListener('click', () => {
    if (kuis.selesai) {
      pergiKe('hasil-kuis/menunggu');
      return;
    }
    if (kuis.nomor < KUIS.soal.length - 1) {
      pindahSoal(kuis.nomor + 1);
      return;
    }
    bukaKumpulKuis();
  });

  /* ---------- Sheet Daftar soal (B11-4) ---------- */

  const daftarSoal = sheetDaftarSoal.querySelector('[data-daftar-soal]');
  const barisSoal = KUIS.soal.map((soal, i) => {
    const li = buatEl('li');
    const tombol = buatEl('button', 'list-item list-item--action');
    tombol.type = 'button';
    const teks = buatEl('span', 'list-item__text');
    teks.append(buatEl('span', 'list-item__title', 'Soal ' + (i + 1)), buatEl('span', 'list-item__sub'));
    const ujung = buatEl('span', 'list-item__trailing');
    const chevron = buatEl('span', 'list-item__chevron');
    const ikon = buatEl('img', 'list-item__chevron-icon');
    Object.assign(ikon, { src: 'assets/img/icon-chevron.svg', width: 20, height: 20, alt: '' });
    chevron.append(ikon);
    ujung.append(chevron);
    tombol.append(teks, ujung);
    tombol.addEventListener('click', () => {
      sheetDaftarSoal.close('');
      pindahSoal(i);
    });
    li.append(tombol);
    daftarSoal.append(li);
    return tombol;
  });

  function bukaDaftarSoal() {
    barisSoal.forEach((tombol, i) => {
      const dijawab = kuis.jawaban[i] !== null;
      let status = dijawab ? 'Sudah dijawab' : 'Belum dijawab';
      if (i === kuis.nomor) status = 'Sedang dibuka · ' + (dijawab ? 'sudah dijawab' : 'belum dijawab');
      tombol.querySelector('.list-item__sub').textContent = status;
      if (i === kuis.nomor) tombol.setAttribute('aria-current', 'step');
      else tombol.removeAttribute('aria-current');
    });
    sheetDaftarSoal.querySelector('[data-daftar-soal-ringkas]').textContent = jumlahDijawab() + ' dari ' + KUIS.soal.length + ' soal sudah dijawab';
    sheetDaftarSoal.querySelector('[data-daftar-soal-kembali]').textContent = 'Kembali ke soal ' + (kuis.nomor + 1);
    bukaSheet(sheetDaftarSoal);
  }

  layarKuis.querySelector('[data-buka-daftar-soal]').addEventListener('click', bukaDaftarSoal);

  /* ---------- Sheet Kumpulkan jawaban (B11-5) ---------- */

  function bukaKumpulKuis() {
    sheetKumpulKuis.querySelector('[data-kumpul-kuis-teks]').textContent =
      'Semua ' + KUIS.soal.length + ' soal sudah dijawab. Sisa waktu ' + formatWaktu(kuis.sisa) + '.';
    bukaSheet(sheetKumpulKuis);
  }

  // "Kumpulkan" → nilai menunggu publikasi (B12-3). "Periksa lagi" cukup menutup sheet.
  sheetKumpulKuis.querySelector('[data-kumpul-kuis]').addEventListener('click', () => {
    hentikanTimerKuis();
    pergiKe('hasil-kuis/menunggu');
  });

  saatTampil.kuis = (state) => {
    const contoh = CONTOH_KUIS[state];
    kuis.nomor = contoh ? contoh.nomor : 0;
    kuis.sisa = contoh ? contoh.sisa : KUIS.menit * 60;
    kuis.selesai = kuis.sisa <= 0;
    // Soal yang sudah dijawab di contoh memakai kunci jawaban (frame Figma memilih A)
    kuis.jawaban = KUIS.soal.map((soal, i) => (contoh && contoh.dijawab.includes(i) ? soal.kunci : null));

    tampilkanSoal();
    jalankanTimerKuis();
    if (state === 'daftar') bukaDaftarSoal();
    if (state === 'kumpulkan') bukaKumpulKuis();
  };

  /* ---------- Hasil kuis: dinilai & menunggu publikasi ---------- */

  const layarHasilKuis = document.querySelector('[data-screen="hasil-kuis"]');

  // Daftar pembahasan 10 soal dari data (frame menampilkan 4 baris pertama)
  function isiDaftarPembahasan() {
    const daftar = layarHasilKuis.querySelector('[data-varian="dinilai"] .list-group');
    const baris = KUIS.soal.map((soal, i) => {
      const benar = KUIS.jawabanHasil[i] === soal.kunci;
      const li = buatEl('li');
      const tombol = buatEl('button', 'list-item list-item--action');
      tombol.type = 'button';
      const teks = buatEl('span', 'list-item__text');
      teks.append(buatEl('span', 'list-item__title', 'Soal ' + (i + 1)), buatEl('span', 'list-item__sub', soal.topik));
      const ujung = buatEl('span', 'list-item__trailing');
      ujung.append(buatEl('span', 'list-item__meta list-item__meta--' + (benar ? 'success' : 'danger'), benar ? 'Benar' : 'Salah'));
      const chevron = buatEl('span', 'list-item__chevron');
      const ikon = buatEl('img', 'list-item__chevron-icon');
      Object.assign(ikon, { src: 'assets/img/icon-chevron.svg', width: 20, height: 20, alt: '' });
      chevron.append(ikon);
      ujung.append(chevron);
      tombol.append(teks, ujung);
      tombol.addEventListener('click', () => pergiKe('pembahasan/' + (i + 1)));
      li.append(tombol);
      return li;
    });
    daftar.replaceChildren(...baris);
  }

  isiDaftarPembahasan();

  saatTampil['hasil-kuis'] = (state) => {
    pilihVarian(layarHasilKuis, state, 'dinilai');
  };

  /* ---------- Pembahasan soal (B12-2): #pembahasan/<nomor soal> ---------- */

  const layarBahas = document.querySelector('[data-screen="pembahasan"]');
  const elBahas = {
    status: layarBahas.querySelector('[data-bahas-status]'),
    statusIkon: layarBahas.querySelector('[data-bahas-status-ikon]'),
    statusTeks: layarBahas.querySelector('[data-bahas-status-teks]'),
    soal: layarBahas.querySelector('[data-bahas-soal]'),
    gambar: layarBahas.querySelector('[data-bahas-gambar]'),
    opsi: layarBahas.querySelector('[data-bahas-opsi]'),
    teks: layarBahas.querySelector('[data-bahas-teks]'),
  };

  function barisOpsiBahas(teks, i, kunci, jawaban) {
    let jenis = 'muted';
    if (i === kunci) jenis = 'correct';
    else if (i === jawaban) jenis = 'wrong';

    const li = buatEl('li', 'option option--' + jenis);
    const huruf = buatEl('span', 'option__letter', HURUF[i]);
    huruf.setAttribute('aria-hidden', 'true');
    li.append(huruf, buatEl('span', 'option__text', teks));
    if (jenis !== 'muted') {
      const tanda = buatEl('img', 'option__mark');
      const altBenar = i === jawaban ? 'Jawabanmu, benar' : 'Kunci jawaban';
      Object.assign(tanda, {
        src: 'assets/img/' + (jenis === 'correct' ? 'icon-opsi-benar.svg' : 'icon-opsi-salah.svg'),
        width: 20,
        height: 20,
        alt: jenis === 'correct' ? altBenar : 'Jawabanmu',
      });
      li.append(tanda);
    }
    return li;
  }

  saatTampil.pembahasan = (state) => {
    const nomor = Number(state);
    const indeks = nomor >= 1 && nomor <= KUIS.soal.length ? nomor - 1 : 3;   // bawaan: soal 4 (frame B12-2)
    const soal = KUIS.soal[indeks];
    const jawaban = KUIS.jawabanHasil[indeks];
    const benar = jawaban === soal.kunci;

    elBahas.status.className = 'badge detail-badge badge--' + (benar ? 'success' : 'danger');
    elBahas.statusIkon.src = 'assets/img/' + (benar ? 'icon-badge-check.svg' : 'icon-badge-alert.svg');
    elBahas.statusTeks.textContent = benar ? 'Benar' : 'Salah';
    elBahas.soal.textContent = soal.teks;
    elBahas.gambar.hidden = !soal.gambar;
    elBahas.opsi.replaceChildren(...soal.opsi.map((teks, i) => barisOpsiBahas(teks, i, soal.kunci, jawaban)));

    const pembuka = benar
      ? 'Jawabanmu ' + HURUF[jawaban] + ', sudah benar.'
      : 'Jawabanmu ' + HURUF[jawaban] + ', kuncinya ' + HURUF[soal.kunci] + '.';
    elBahas.teks.replaceChildren();
    [pembuka, ...soal.bahas].forEach((baris, i) => {
      if (i > 0) elBahas.teks.append(document.createElement('br'));
      elBahas.teks.append(baris);
    });
  };

  /* ---------- Mulai ---------- */

  mulaiSplash();
}
