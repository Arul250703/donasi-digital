import "../styles/home.css";
import { NavLink } from "react-router-dom";

function Home() {
  return (
    <div className="page home-page">

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-badge">Platform Donasi Digital</span>
          <h1>Bantu Sesama dengan Mudah</h1>
          <p>
            Bantuan Digital membantu masyarakat menyalurkan donasi
            secara cepat, aman, dan transparan melalui satu platform terpercaya.
          </p>
          <NavLink to="/program" className="btn primary">
            Lihat Program Donasi
          </NavLink>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h2>120+</h2>
          <p>Program Sosial</p>
        </div>
        <div className="stat-card">
          <h2>3.500+</h2>
          <p>Donatur Aktif</p>
        </div>
        <div className="stat-card">
          <h2>Rp 850 Jt</h2>
          <p>Dana Tersalurkan</p>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="highlight">
        <h3>Kenapa Memilih Bantuan Digital?</h3>
        <p className="section-desc">
          Kami berkomitmen menghadirkan sistem donasi yang transparan dan mudah digunakan.
        </p>

        <ul className="highlight-list">
          <li>✔ Transparan dengan laporan donasi</li>
          <li>✔ Proses cepat & sederhana</li>
          <li>✔ Sistem aman dan terpercaya</li>
        </ul>
      </section>

      {/* PROGRAM */}
      <section className="program-preview">
        <h3>Program Populer</h3>
        <p className="section-desc">
          Program yang paling banyak mendapatkan dukungan.
        </p>

        <div className="program-grid">
          {[
            {
              title: "Bantuan Korban Bencana",
              img: "https://i.pinimg.com/736x/fa/ff/c4/faffc4e39b8c10b02f0b298f3303fd6c.jpg",
              desc: "Membantu masyarakat terdampak bencana alam.",
            },
            {
              title: "Donasi Pendidikan",
              img: "https://i.pinimg.com/736x/f1/48/e5/f148e52631e27a30b46465f8635511a6.jpg",
              desc: "Mendukung pendidikan anak-anak kurang mampu.",
            },
            {
              title: "Bantuan Kesehatan",
              img: "https://i.pinimg.com/1200x/2c/3e/7a/2c3e7a9bdf6e256efe25770f9c2bd836.jpg",
              desc: "Membantu biaya pengobatan masyarakat.",
            },
          ].map((item, index) => (
            <div className="program-card" key={index}>
              <img src={item.img} alt={item.title} />
              <div className="program-body">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <NavLink to="/program" className="btn outline">
                  Lihat Detail
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Setiap Donasi Anda Sangat Berarti</h2>
        <p>Bersama kita bisa membantu lebih banyak orang.</p>
        <NavLink to="/program" className="btn primary">
          Donasi Sekarang
        </NavLink>
      </section>

    </div>
  );
}

export default Home;
