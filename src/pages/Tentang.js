import "../styles/tentang.css";

function Tentang() {
  return (
    <div className="page tentang-page">

      {/* HEADER */}
      <header className="tentang-header">
        <h1>Tentang Kami</h1>
        <p>
          Mengenal lebih dekat platform <strong>Bantuan Digital</strong>
        </p>
      </header>

      {/* CONTENT */}
      <section className="tentang-content">
        <p>
          <strong>Bantuan Digital</strong> adalah platform donasi berbasis web
          yang bertujuan membantu masyarakat dalam menyalurkan bantuan sosial
          secara online dengan mudah, aman, dan transparan.
        </p>

        <p>
          Kami menyediakan berbagai program sosial yang dapat dipilih sesuai
          kepedulian Anda, mulai dari bidang pendidikan, kesehatan, pangan,
          hingga bantuan untuk korban bencana alam.
        </p>

        <p>
          Website ini dikembangkan menggunakan <strong>React JS</strong> dan
          dirancang dengan antarmuka yang sederhana agar dapat digunakan oleh
          semua kalangan masyarakat.
        </p>
      </section>

    </div>
  );
}

export default Tentang;
