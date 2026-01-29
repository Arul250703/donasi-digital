import "../styles/donasi.css";
import { useParams } from "react-router-dom";
import { useState } from "react";

const programData = {
  pendidikan: {
    title: "Bantuan Pendidikan",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350",
    description:
      "Program ini bertujuan membantu anak-anak kurang mampu agar mendapatkan pendidikan yang layak.",
  },
  medis: {
    title: "Bantuan Medis",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309",
    description:
      "Mendukung biaya pengobatan dan perawatan kesehatan masyarakat.",
  },
  pangan: {
    title: "Bantuan Pangan",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    description:
      "Menyalurkan bantuan makanan bagi keluarga yang membutuhkan.",
  },
  bencana: {
    title: "Bantuan Bencana Alam",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d",
    description:
      "Membantu korban bencana alam dengan kebutuhan darurat dan pemulihan.",
  },
};

function Donasi() {
  const { slug } = useParams();
  const program = programData[slug];

  const [success, setSuccess] = useState(false);
  const [nominal, setNominal] = useState("");

  if (!program) {
    return <h2 style={{ textAlign: "center" }}>Program tidak ditemukan</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="page donasi-page">
      <div className="donasi-container">

        {/* INFO PROGRAM */}
        <div className="donasi-program">
          <img src={program.image} alt={program.title} />
          <h1>{program.title}</h1>
          <p>{program.description}</p>
        </div>

        {/* FORM / SUCCESS */}
        <div className="donasi-box">
          {success ? (
            <div className="donasi-success">
              <h2>Terima kasih 💙</h2>
              <p>Donasi kamu telah berhasil dicatat.</p>
              <span>
                Semoga kebaikanmu dibalas dengan keberkahan 🙏
              </span>
            </div>
          ) : (
            <form className="donasi-form" onSubmit={handleSubmit}>
              <h3>Form Donasi</h3>

              <label>Nama Donatur</label>
              <input
                type="text"
                placeholder="Nama Lengkap"
                required
              />

              <label>Nominal Donasi</label>
              <input
                type="number"
                placeholder="Contoh: 50000"
                value={nominal}
                onChange={(e) => setNominal(e.target.value)}
                required
              />

              <div className="nominal-list">
                {[50000, 100000, 250000].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setNominal(item)}
                  >
                    Rp {item.toLocaleString("id-ID")}
                  </button>
                ))}
              </div>

              <label>Metode Pembayaran</label>
              <select required>
                <option value="">Pilih Metode</option>
                <option>Transfer Bank</option>
                <option>QRIS</option>
                <option>E-Wallet (Dana / OVO)</option>
              </select>

              <label>Pesan / Doa (opsional)</label>
              <textarea placeholder="Semoga bermanfaat"></textarea>

              <button type="submit" className="donasi-btn">
                Donasi Sekarang
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

export default Donasi;
