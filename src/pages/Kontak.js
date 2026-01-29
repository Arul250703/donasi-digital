import "../styles/kontak.css";

function Kontak() {
  return (
    <div className="page kontak-page">
      
      <header className="kontak-header">
        <h1>Kontak Kami</h1>
        <p>
          Jika Anda memiliki pertanyaan atau membutuhkan bantuan,
          silakan hubungi kami melalui informasi di bawah ini.
        </p>
      </header>

      <section className="kontak-info">
        <div className="kontak-item">
          <span className="kontak-label">Email</span>
          <a href="mailto:dede.rifa_ti23@nusaputra.ac.id">
            dede.rifa_ti23@nusaputra.ac.id
          </a>
        </div>

        <div className="kontak-item">
          <span className="kontak-label">WhatsApp</span>
          <a
            href="https://wa.me/6285720922297"
            target="_blank"
            rel="noopener noreferrer"
          >
            085720922297
          </a>
        </div>

        <div className="kontak-item">
          <span className="kontak-label">Alamat</span>
          <p>jl rakosasih</p>
        </div>
      </section>

      <div className="kontak-box">
        <p>
          Kami berkomitmen memberikan layanan terbaik.
          Tim kami akan merespons pesan Anda secepat mungkin.
        </p>
      </div>

    </div>
  );
}

export default Kontak;
