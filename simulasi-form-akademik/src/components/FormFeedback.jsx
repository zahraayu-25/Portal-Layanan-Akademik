function FormFeedback({
  feedback,
  handleFeedback,
  submitFeedback,
  resetFeedback,
  hasil,
}) {
  return (
    <section id="form-feedback" className="form-card card-feedback">
      <div className="form-header">
        <div className="form-header-left">
          <div className="icon-badge icon-badge-gold" aria-hidden="true">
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
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <span className="form-kicker">Layanan 03 • Evaluasi</span>
            <h2>Form Kritik dan Saran</h2>
            <p className="form-subtitle">
              Bagikan penilaian dan masukan untuk peningkatan kualitas layanan
              akademik.
            </p>
          </div>
        </div>
        <span className={`status-pill ${hasil ? 'is-saved' : ''}`}>
          {hasil ? '✓ Terkirim' : 'Siap Diisi'}
        </span>
      </div>

      <div className="form-content">
        <form onSubmit={submitFeedback} className="form-body">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="feedback-nama">
                Nama <span className="req">*</span>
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
                  id="feedback-nama"
                  type="text"
                  name="nama"
                  placeholder="Masukkan nama Anda"
                  value={feedback.nama}
                  onChange={handleFeedback}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="feedback-penilaian">
                Penilaian Layanan <span className="req">*</span>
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
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </span>
                <select
                  id="feedback-penilaian"
                  name="penilaian"
                  value={feedback.penilaian}
                  onChange={handleFeedback}
                  required
                >
                  <option value="">-- Pilih Penilaian --</option>
                  <option value="Sangat Baik">Sangat Baik</option>
                  <option value="Baik">Baik</option>
                  <option value="Cukup">Cukup</option>
                  <option value="Kurang">Kurang</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="feedback-pesan">
              Kritik dan Saran <span className="req">*</span>
            </label>
            <div className="input-field textarea-field">
              <textarea
                id="feedback-pesan"
                name="pesan"
                rows="4"
                placeholder="Tuliskan kritik dan saran Anda untuk layanan akademik..."
                value={feedback.pesan}
                onChange={handleFeedback}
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
              <span>Kirim Feedback</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetFeedback}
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
            {/* Kiri: Bukti Bahwa Feedback Dikirim */}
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
                Masukan Diterima
              </span>
              <h3>Feedback Berhasil Dikirim</h3>
              <p className="bukti-desc">
                Terima kasih! Evaluasi Anda telah diverifikasi dan tercatat
                untuk peningkatan layanan kampus.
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

            {/* Kanan: Rincian Isi Kritik dan Saran */}
            <div className="rincian-panel">
              <div className="rincian-header">
                <div>
                  <span className="rincian-kicker">Bukti Digital</span>
                  <h4>Rincian Kritik dan Saran</h4>
                </div>
                <span className="hasil-badge">Tercatat</span>
              </div>

              <div className="hasil-list">
                <div className="hasil-item">
                  <span className="hasil-label">Nama</span>
                  <span className="hasil-value">{hasil.nama}</span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Penilaian Layanan</span>
                  <span className="hasil-value">
                    <span className="rating-chip">{hasil.penilaian}</span>
                  </span>
                </div>
                <div className="hasil-item">
                  <span className="hasil-label">Kritik dan Saran</span>
                  <span className="hasil-value">{hasil.pesan}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default FormFeedback;
