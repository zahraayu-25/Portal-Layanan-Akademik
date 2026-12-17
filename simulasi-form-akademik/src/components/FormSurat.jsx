function FormSurat({ surat, handleSurat, submitSurat, resetSurat, hasil }) {
  return (
    <section id="form-surat" className="form-card card-surat">
      <div className="form-header">
        <div className="form-header-left">
          <div className="icon-badge icon-badge-burgundy" aria-hidden="true">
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
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <div>
            <span className="form-kicker">Layanan 02 • Administrasi</span>
            <h2>Form Pengajuan Surat</h2>
            <p className="form-subtitle">
              Ajukan permohonan surat resmi akademik sesuai kebutuhan Anda.
            </p>
          </div>
        </div>
        <span className={`status-pill ${hasil ? 'is-saved' : ''}`}>
          {hasil ? '✓ Diajukan' : 'Siap Diisi'}
        </span>
      </div>

      <div className="form-content">
        <form onSubmit={submitSurat} className="form-body">
          <div className="form-group">
            <label htmlFor="surat-nama">
              Nama Pemohon <span className="req">*</span>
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
                id="surat-nama"
                type="text"
                name="nama"
                placeholder="Masukkan nama lengkap pemohon"
                value={surat.nama}
                onChange={handleSurat}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="surat-jenis">
                Jenis Surat <span className="req">*</span>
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </span>
                <select
                  id="surat-jenis"
                  name="jenisSurat"
                  value={surat.jenisSurat}
                  onChange={handleSurat}
                  required
                >
                  <option value="">-- Pilih Jenis Surat --</option>
                  <option value="Surat Keterangan Aktif Kuliah">
                    Surat Keterangan Aktif Kuliah
                  </option>
                  <option value="Surat Pengantar Magang">
                    Surat Pengantar Magang
                  </option>
                  <option value="Surat Izin Penelitian">
                    Surat Izin Penelitian
                  </option>
                  <option value="Surat Keterangan Lulus">
                    Surat Keterangan Lulus
                  </option>
                  <option value="Surat Rekomendasi Beasiswa">
                    Surat Rekomendasi Beasiswa
                  </option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="surat-tanggal">
                Tanggal Pengajuan <span className="req">*</span>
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
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <input
                  id="surat-tanggal"
                  type="date"
                  name="tanggal"
                  value={surat.tanggal}
                  onChange={handleSurat}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="surat-keperluan">
              Keperluan <span className="req">*</span>
            </label>
            <div className="input-field textarea-field">
              <textarea
                id="surat-keperluan"
                name="keperluan"
                rows="3"
                placeholder="Tuliskan keperluan pengajuan surat secara singkat dan jelas..."
                value={surat.keperluan}
                onChange={handleSurat}
                required
              />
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
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
              <span>Ajukan Surat</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetSurat}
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
            {/* Kiri: Bukti Bahwa Pengajuan Surat Dikirim */}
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
                Pengajuan Diterima
              </span>
              <h3>Surat Berhasil Diajukan</h3>
              <p className="bukti-desc">
                Bukti resmi bahwa permohonan surat Anda telah masuk ke antrean
                verifikasi staf BAAK.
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

            {/* Kanan: Rincian Isi Pengajuan Surat */}
            <div className="rincian-panel">
              <div className="rincian-header">
                <div>
                  <span className="rincian-kicker">Bukti Digital</span>
                  <h4>Rincian Pengajuan Surat</h4>
                </div>
                <span className="hasil-badge">Tercatat</span>
              </div>

              <div className="hasil-list">
                <div className="hasil-item">
                  <span className="hasil-label">Nama Pemohon</span>
                  <span className="hasil-value">{hasil.nama}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Jenis Surat</span>
                  <span className="hasil-value">{hasil.jenisSurat}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Tanggal Pengajuan</span>
                  <span className="hasil-value">{hasil.tanggal}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Keperluan</span>
                  <span className="hasil-value">{hasil.keperluan}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FormSurat;
