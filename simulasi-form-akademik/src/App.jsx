import { useState } from 'react';
import './App.css';
import FormMahasiswa from './components/FormMahasiswa';
import FormSurat from './components/FormSurat';
import FormFeedback from './components/FormFeedback';

function App() {
  // State navigasi tampilan (Semua atau fokus satu layanan)
  const [activeTab, setActiveTab] = useState('semua');

  // State untuk Form Data Mahasiswa
  const [mahasiswa, setMahasiswa] = useState({
    nama: '',
    nim: '',
    email: '',
    prodi: '',
    gender: '',
  });
  const [hasilMahasiswa, setHasilMahasiswa] = useState(null);

  // State untuk Form Pengajuan Surat
  const [surat, setSurat] = useState({
    nama: '',
    jenisSurat: '',
    tanggal: '',
    keperluan: '',
  });
  const [hasilSurat, setHasilSurat] = useState(null);

  // State untuk Form Kritik dan Saran
  const [feedback, setFeedback] = useState({
    nama: '',
    penilaian: '',
    pesan: '',
  });
  const [hasilFeedback, setHasilFeedback] = useState(null);

  // Helper pembuat metadata bukti pengiriman (No. Referensi & Waktu Kirim)
  function buatBuktiPengiriman(kodePrefix) {
    const sekarang = new Date();
    const nomorAcak = Math.floor(1000 + Math.random() * 9000);
    const noReferensi = `${kodePrefix}-${sekarang.getFullYear()}-${nomorAcak}`;
    const waktuKirim = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(sekarang);

    return {
      noReferensi,
      waktuKirim: `${waktuKirim} WIB`,
    };
  }

  // Handler Form Mahasiswa
  function handleMahasiswa(e) {
    const { name, value } = e.target;
    setMahasiswa({
      ...mahasiswa,
      [name]: value,
    });
  }

  function submitMahasiswa(e) {
    e.preventDefault();
    const bukti = buatBuktiPengiriman('MHS');
    setHasilMahasiswa({
      ...mahasiswa,
      ...bukti,
    });
  }

  function resetMahasiswa() {
    setMahasiswa({
      nama: '',
      nim: '',
      email: '',
      prodi: '',
      gender: '',
    });
    setHasilMahasiswa(null);
  }

  // Handler Form Pengajuan Surat
  function handleSurat(e) {
    const { name, value } = e.target;
    setSurat({
      ...surat,
      [name]: value,
    });
  }

  function submitSurat(e) {
    e.preventDefault();
    const bukti = buatBuktiPengiriman('SRT');
    setHasilSurat({
      ...surat,
      ...bukti,
    });
  }

  function resetSurat() {
    setSurat({
      nama: '',
      jenisSurat: '',
      tanggal: '',
      keperluan: '',
    });
    setHasilSurat(null);
  }

  // Handler Form Kritik dan Saran
  function handleFeedback(e) {
    const { name, value } = e.target;
    setFeedback({
      ...feedback,
      [name]: value,
    });
  }

  function submitFeedback(e) {
    e.preventDefault();
    const bukti = buatBuktiPengiriman('FBK');
    setHasilFeedback({
      ...feedback,
      ...bukti,
    });
  }

  function resetFeedback() {
    setFeedback({
      nama: '',
      penilaian: '',
      pesan: '',
    });
    setHasilFeedback(null);
  }

  const totalTersimpan =
    (hasilMahasiswa ? 1 : 0) + (hasilSurat ? 1 : 0) + (hasilFeedback ? 1 : 0);
  const progressPersen = Math.round((totalTersimpan / 3) * 100);

  function bukaLayanan(tab) {
    setActiveTab(tab);
    const el = document.getElementById('layanan-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div id="beranda" className="page-wrapper">
      {/* Top Institutional Navbar */}
      <nav className="topbar" aria-label="Navigasi Utama">
        <div className="topbar-inner">
          <a href="#beranda" className="brand">
            <span className="brand-crest" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </span>
            <span className="brand-text">
              <strong>Kampus PEI</strong>
              <small>Layanan Akademik • Politeknik Enjinering Indorama</small>
            </span>
          </a>

          <div className="topbar-links">
            <a href="#beranda">Beranda</a>
            <a href="#informasi-portal">Informasi</a>
            <a href="#layanan-form">Layanan Form</a>
            <a href="#kontak-baak">Kontak</a>
          </div>

          <div className="semester-pill">
            <span className="live-dot" aria-hidden="true" />
            <span>Semester Genap 2025/2026</span>
          </div>
        </div>
      </nav>

      <div className="container">
        {/* Editorial Split Hero Banner */}
        <header className="header hero-banner">
          <div className="hero-grid">
            <div className="hero-text">
              <span className="header-eyebrow">
                Politeknik Enjinering Indorama
              </span>
              <h1>Kampus PEI &amp; Layanan Akademik</h1>
              <div className="hero-divider" aria-hidden="true">
                <span className="ornament-line" />
                <span className="ornament-diamond" />
                <span className="ornament-line" />
              </div>
              <p className="hero-desc">
                Portal layanan akademik resmi Kampus PEI bagi mahasiswa untuk
                pemutakhiran data diri, pengajuan surat keterangan akademik,
                serta penyampaian kritik dan saran secara mudah dan transparan.
              </p>

              <div className="hero-actions">
                <a href="#layanan-form" className="hero-btn hero-btn-gold">
                  <span>Mulai Ajukan Layanan</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a href="#informasi-portal" className="hero-btn hero-btn-ghost">
                  Panduan &amp; Informasi
                </a>
              </div>

              <div className="hero-metrics">
                <div className="metric-item">
                  <strong>3 Layanan</strong>
                  <span>Terintegrasi Daring</span>
                </div>
                <div className="metric-divider" aria-hidden="true" />
                <div className="metric-item">
                  <strong>1–2 Hari</strong>
                  <span>Estimasi Proses Surat</span>
                </div>
                <div className="metric-divider" aria-hidden="true" />
                <div className="metric-item">
                  <strong>24 Jam</strong>
                  <span>Akses Portal Mahasiswa</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo-frame">
                <img
                  src="/images/gedung-pei.png"
                  alt="Gedung Kampus Politeknik Enjinering Indorama (PEI)"
                  className="hero-photo"
                />
                <div className="hero-photo-caption">
                  <span className="caption-badge">Kampus PEI</span>
                  <div>
                    <strong>Politeknik Enjinering Indorama</strong>
                    <span>Layanan Akademik • Senin – Jumat, 08.00 – 16.00 WIB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Strip Informasi & Pengumuman Portal */}
        <section
          id="informasi-portal"
          className="info-section"
          aria-label="Informasi dan Pengumuman Akademik"
        >
          <div className="info-grid">
            <article className="info-card">
              <div className="info-card-top">
                <span className="info-icon info-icon-maroon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </span>
                <span className="info-tag">Pengumuman</span>
              </div>
              <h3>Pemutakhiran Data Semester Genap</h3>
              <p>
                Mahasiswa aktif diimbau memastikan kebenaran NIM, email
                institusi, dan program studi sebelum mengajukan surat keterangan
                akademik maupun rekomendasi beasiswa.
              </p>
            </article>

            <article className="info-card">
              <div className="info-card-top">
                <span className="info-icon info-icon-burgundy" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                </span>
                <span className="info-tag">Alur Layanan</span>
              </div>
              <h3>Tahapan Pengajuan Dokumen</h3>
              <ol className="mini-steps">
                <li>
                  <span>01</span> Lengkapi formulir sesuai jenis layanan.
                </li>
                <li>
                  <span>02</span> Periksa ringkasan konfirmasi yang tampil.
                </li>
                <li>
                  <span>03</span> Verifikasi &amp; penerbitan oleh staf BAAK.
                </li>
              </ol>
            </article>

            <article className="info-card">
              <div className="info-card-top">
                <span className="info-icon info-icon-gold" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span className="info-tag">Jam Operasional</span>
              </div>
              <h3>Loket Layanan Akademik</h3>
              <ul className="schedule-list">
                <li>
                  <span>Senin – Kamis</span>
                  <strong>08.00 – 16.00 WIB</strong>
                </li>
                <li>
                  <span>Jumat</span>
                  <strong>08.00 – 15.30 WIB</strong>
                </li>
                <li>
                  <span>Istirahat</span>
                  <strong>12.00 – 13.00 WIB</strong>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Bagian Utama: Layanan Form + Sidebar Informasi */}
        <section id="layanan-form" className="workspace-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Layanan Mandiri Mahasiswa</span>
              <h2>Formulir Layanan Akademik</h2>
              <p>
                Pilih seluruh layanan sekaligus atau fokus pada satu formulir
                yang ingin Anda isi.
              </p>
            </div>

            <nav className="tab-bar" aria-label="Pilih Layanan Akademik">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'semua' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('semua')}
              >
                <span>Semua</span>
                <span className="tab-count">{totalTersimpan}/3</span>
              </button>

              <button
                type="button"
                className={`tab-btn ${
                  activeTab === 'mahasiswa' ? 'is-active' : ''
                }`}
                onClick={() => setActiveTab('mahasiswa')}
              >
                <span>Data Mahasiswa</span>
                {hasilMahasiswa && (
                  <span className="tab-check" aria-label="Tersimpan">
                    ✓
                  </span>
                )}
              </button>

              <button
                type="button"
                className={`tab-btn ${activeTab === 'surat' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('surat')}
              >
                <span>Pengajuan Surat</span>
                {hasilSurat && (
                  <span className="tab-check" aria-label="Tersimpan">
                    ✓
                  </span>
                )}
              </button>

              <button
                type="button"
                className={`tab-btn ${
                  activeTab === 'feedback' ? 'is-active' : ''
                }`}
                onClick={() => setActiveTab('feedback')}
              >
                <span>Kritik &amp; Saran</span>
                {hasilFeedback && (
                  <span className="tab-check" aria-label="Tersimpan">
                    ✓
                  </span>
                )}
              </button>
            </nav>
          </div>

          <div className="portal-layout">
            {/* Kolom Utama: 3 Komponen Form */}
            <main className="forms-stack">
              {(activeTab === 'semua' || activeTab === 'mahasiswa') && (
                <FormMahasiswa
                  mahasiswa={mahasiswa}
                  handleMahasiswa={handleMahasiswa}
                  submitMahasiswa={submitMahasiswa}
                  resetMahasiswa={resetMahasiswa}
                  hasil={hasilMahasiswa}
                />
              )}

              {(activeTab === 'semua' || activeTab === 'surat') && (
                <FormSurat
                  surat={surat}
                  handleSurat={handleSurat}
                  submitSurat={submitSurat}
                  resetSurat={resetSurat}
                  hasil={hasilSurat}
                />
              )}

              {(activeTab === 'semua' || activeTab === 'feedback') && (
                <FormFeedback
                  feedback={feedback}
                  handleFeedback={handleFeedback}
                  submitFeedback={submitFeedback}
                  resetFeedback={resetFeedback}
                  hasil={hasilFeedback}
                />
              )}
            </main>

            {/* Sidebar Kanan: Progres, Visual Layanan & Bantuan */}
            <aside className="portal-sidebar" aria-label="Ringkasan dan Panduan">
              {/* Widget Progres Pengisian */}
              <div className="sidebar-card">
                <div className="sidebar-card-head">
                  <h3>Status Pengisian</h3>
                  <span className="progress-badge">{progressPersen}%</span>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <div
                    className="progress-fill"
                    style={{ width: `${progressPersen}%` }}
                  />
                </div>
                <ul className="checklist">
                  <li>
                    <button
                      type="button"
                      className={`checklist-btn ${
                        hasilMahasiswa ? 'is-done' : ''
                      }`}
                      onClick={() => bukaLayanan('mahasiswa')}
                    >
                      <span className="check-circle">
                        {hasilMahasiswa ? '✓' : '1'}
                      </span>
                      <span className="check-text">
                        <strong>Data Mahasiswa</strong>
                        <small>
                          {hasilMahasiswa ? hasilMahasiswa.nama : 'Belum diisi'}
                        </small>
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={`checklist-btn ${hasilSurat ? 'is-done' : ''}`}
                      onClick={() => bukaLayanan('surat')}
                    >
                      <span className="check-circle">
                        {hasilSurat ? '✓' : '2'}
                      </span>
                      <span className="check-text">
                        <strong>Pengajuan Surat</strong>
                        <small>
                          {hasilSurat ? hasilSurat.jenisSurat : 'Belum diajukan'}
                        </small>
                      </span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={`checklist-btn ${
                        hasilFeedback ? 'is-done' : ''
                      }`}
                      onClick={() => bukaLayanan('feedback')}
                    >
                      <span className="check-circle">
                        {hasilFeedback ? '✓' : '3'}
                      </span>
                      <span className="check-text">
                        <strong>Kritik &amp; Saran</strong>
                        <small>
                          {hasilFeedback
                            ? `Penilaian: ${hasilFeedback.penilaian}`
                            : 'Belum dikirim'}
                        </small>
                      </span>
                    </button>
                  </li>
                </ul>
              </div>

              {/* Widget Gambar Editorial + Panduan */}
              <div className="sidebar-card sidebar-media-card">
                <div className="sidebar-photo-wrap">
                  <img
                    src="/images/academic-service.jpg"
                    alt="Suasana Meja Layanan dan Studi Akademik"
                    className="sidebar-photo"
                  />
                  <span className="photo-tag">Panduan Cepat</span>
                </div>
                <div className="sidebar-media-body">
                  <h3>Tips Pengajuan Lancar</h3>
                  <ul className="tips-list">
                    <li>
                      Gunakan <strong>email resmi kampus</strong> agar notifikasi
                      validasi mudah diterima.
                    </li>
                    <li>
                      Jelaskan <strong>keperluan surat</strong> secara spesifik
                      (misalnya instansi tujuan magang atau beasiswa).
                    </li>
                    <li>
                      Gunakan tombol <strong>Reset</strong> jika ingin
                      mengulang pengisian formulir dari awal.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Widget Kontak BAAK */}
              <div className="sidebar-card sidebar-contact">
                <span className="contact-kicker">Pusat Bantuan BAAK</span>
                <h3>Butuh Bantuan Lebih Lanjut?</h3>
                <p>
                  Tim layanan akademik siap membantu kendala administrasi Anda
                  pada jam kerja.
                </p>
                <div className="contact-list">
                  <div className="contact-item">
                    <span className="contact-label">Email</span>
                    <strong>akademik@pei.ac.id</strong>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">Telepon</span>
                    <strong>(0264) 8301-041</strong>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">Lokasi</span>
                    <strong>Gedung Utama Kampus PEI, Purwakarta</strong>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>

      {/* Footer Institusional Velvet Maroon */}
      <footer id="kontak-baak" className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-grid">
            <div className="footer-col-brand">
              <div className="footer-logo">
                <span className="brand-crest footer-crest" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </span>
                <div>
                  <strong>Kampus PEI &amp; Layanan Akademik</strong>
                  <small>Politeknik Enjinering Indorama</small>
                </div>
              </div>
              <p>
                Platform digital Layanan Akademik Kampus PEI untuk memudahkan
                administrasi mahasiswa secara terintegrasi, cepat, dan
                transparan.
              </p>
            </div>

            <div className="footer-col">
              <h4>Menu Layanan</h4>
              <ul>
                <li>
                  <button
                    type="button"
                    onClick={() => bukaLayanan('mahasiswa')}
                  >
                    Form Data Mahasiswa
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => bukaLayanan('surat')}>
                    Form Pengajuan Surat
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => bukaLayanan('feedback')}>
                    Form Kritik dan Saran
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Kontak &amp; Alamat</h4>
              <ul>
                <li>Gedung Utama Kampus PEI, Purwakarta</li>
                <li>Senin – Jumat, 08.00 – 16.00 WIB</li>
                <li>akademik@pei.ac.id</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 Kampus PEI — Layanan Akademik. Seluruh hak cipta
              dilindungi.
            </span>
            <span className="footer-note">
              Catatan: Data disimpan sementara di React State dan akan tereset
              saat halaman dimuat ulang.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
