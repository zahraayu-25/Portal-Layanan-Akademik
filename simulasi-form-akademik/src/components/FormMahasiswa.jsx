function FormMahasiswa({
  mahasiswa,
  handleMahasiswa,
  submitMahasiswa,
  resetMahasiswa,
  hasil,
}) {
  return (
    <section id="form-mahasiswa" className="form-card card-mahasiswa">
      <div className="form-header">
        <div className="form-header-left">
          <div className="icon-badge icon-badge-maroon" aria-hidden="true">
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <span className="form-kicker">Layanan 01 • Registrasi</span>
            <h2>Form Data Mahasiswa</h2>
            <p className="form-subtitle">
              Lengkapi identitas diri dan program studi mahasiswa dengan benar.
            </p>
          </div>
        </div>
        <span className={`status-pill ${hasil ? 'is-saved' : ''}`}>
          {hasil ? '✓ Tersimpan' : 'Siap Diisi'}
        </span>
      </div>

      <div className="form-content">
        <form onSubmit={submitMahasiswa} className="form-body">
          <div className="form-group">
            <label htmlFor="mhs-nama">
              Nama Lengkap <span className="req">*</span>
            </label>
            <div className="input-field">
              <span className="field-icon" aria-hidden="true">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                id="mhs-nama"
                type="text"
                name="nama"
                placeholder="Masukkan nama lengkap sesuai KTM"
                value={mahasiswa.nama}
                onChange={handleMahasiswa}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="mhs-nim">
                NIM <span className="req">*</span>
              </label>
              <div className="input-field">
                <span className="field-icon" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <line x1="7" y1="9" x2="17" y2="9" />
                    <line x1="7" y1="13" x2="13" y2="13" />
                  </svg>
                </span>
                <input
                  id="mhs-nim"
                  type="text"
                  name="nim"
                  placeholder="Contoh: 230411100001"
                  value={mahasiswa.nim}
                  onChange={handleMahasiswa}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="mhs-email">
                Email Institusi <span className="req">*</span>
              </label>
              <div className="input-field">
                <span className="field-icon" aria-hidden="true">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <input
                  id="mhs-email"
                  type="email"
                  name="email"
                  placeholder="nama@pei.ac.id"
                  value={mahasiswa.email}
                  onChange={handleMahasiswa}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="mhs-prodi">
              Program Studi <span className="req">*</span>
            </label>
            <div className="input-field select-wrapper">
              <span className="field-icon" aria-hidden="true">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </span>
              <select
                id="mhs-prodi"
                name="prodi"
                value={mahasiswa.prodi}
                onChange={handleMahasiswa}
                required
              >
                <option value="">-- Pilih Program Studi --</option>
                <option value="Teknik Informatika">Teknik Informatika</option>
                <option value="Sistem Informasi">Sistem Informasi</option>
                <option value="Teknik Komputer">Teknik Komputer</option>
                <option value="Manajemen Informatika">
                  Manajemen Informatika
                </option>
                <option value="Ilmu Komputer">Ilmu Komputer</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>
              Jenis Kelamin <span className="req">*</span>
            </label>
            <div className="radio-group">
              <label
                className={`radio-option ${
                  mahasiswa.gender === 'Laki-laki' ? 'is-selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value="Laki-laki"
                  checked={mahasiswa.gender === 'Laki-laki'}
                  onChange={handleMahasiswa}
                  required
                />
                <span className="radio-indicator" aria-hidden="true" />
                <span>Laki-laki</span>
              </label>

              <label
                className={`radio-option ${
                  mahasiswa.gender === 'Perempuan' ? 'is-selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value="Perempuan"
                  checked={mahasiswa.gender === 'Perempuan'}
                  onChange={handleMahasiswa}
                  required
                />
                <span className="radio-indicator" aria-hidden="true" />
                <span>Perempuan</span>
              </label>
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="btn btn-primary">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              <span>Simpan Data</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetMahasiswa}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>Reset</span>
            </button>
          </div>
        </form>

        {hasil && (
          <div
            className="hasil verifikasi-card"
            role="status"
            aria-live="polite"
          >
            {/* Kiri: Bukti Bahwa Data Berhasil Dikirim */}
            <div className="bukti-panel">
              <div className="bukti-icon-ring" aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="bukti-status-pill">
                <span className="bukti-dot" aria-hidden="true" />
                Terverifikasi Sistem
              </span>
              <h3>Data Berhasil Dikirim</h3>
              <p className="bukti-desc">
                Bukti resmi bahwa data mahasiswa Anda telah diterima dan
                tercatat di portal akademik.
              </p>

              <div className="bukti-meta">
                <div className="bukti-meta-row">
                  <span>No. Referensi</span>
                  <strong className="ref-code">{hasil.noReferensi}</strong>
                </div>
                <div className="bukti-meta-row">
                  <span>Waktu Kirim</span>
                  <strong>{hasil.waktuKirim}</strong>
                </div>
              </div>
            </div>

            {/* Kanan: Rincian Isi Formulir */}
            <div className="rincian-panel">
              <div className="rincian-header">
                <div>
                  <span className="rincian-kicker">Bukti Digital</span>
                  <h4>Rincian Data Mahasiswa</h4>
                </div>
                <span className="hasil-badge">Tercatat</span>
              </div>

              <div className="hasil-list">
                <div className="hasil-item">
                  <span className="hasil-label">Nama Lengkap</span>
                  <span className="hasil-value">{hasil.nama}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">NIM</span>
                  <span className="hasil-value">{hasil.nim}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Email Institusi</span>
                  <span className="hasil-value">{hasil.email}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Program Studi</span>
                  <span className="hasil-value">{hasil.prodi}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Jenis Kelamin</span>
                  <span className="hasil-value">{hasil.gender}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FormMahasiswa;
