import "../styles/caraDonasi.css";
import { NavLink } from "react-router-dom";

function CaraDonasi() {
  const steps = [
    {
      number: 1,
      title: "Pilih Program Donasi",
      desc: "Pilih program donasi yang sesuai dengan niat kebaikan Anda.",
    },
    {
      number: 2,
      title: "Masukkan Nominal Donasi",
      desc: "Tentukan jumlah donasi sesuai kemampuan Anda.",
    },
    {
      number: 3,
      title: "Lengkapi Data Donatur",
      desc: "Isi nama dan data pendukung untuk keperluan konfirmasi.",
    },
    {
      number: 4,
      title: "Pilih Metode Pembayaran",
      desc: "Gunakan transfer bank, e-wallet, atau QRIS.",
    },
    {
      number: 5,
      title: "Donasi Berhasil",
      desc: "Terima kasih telah berbagi kebaikan 💙",
    },
  ];

  return (
    <div className="page cara-donasi-page">
      {/* HEADER */}
      <div className="cara-header">
        <h1>Cara Donasi</h1>
        <p>
          Ikuti langkah mudah berikut untuk menyalurkan bantuan melalui
          <strong> Bantuan Digital</strong>.
        </p>
      </div>

      {/* STEPS */}
      <div className="cara-steps">
        {steps.map((step) => (
          <div
            key={step.number}
            className={`step-card ${
              step.number === 5 ? "step-success" : ""
            }`}
          >
            <div className="step-circle">{step.number}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="cara-cta">
        <h2>Siap Berbagi Kebaikan?</h2>
        <p>Setiap donasi Anda membawa harapan bagi mereka yang membutuhkan.</p>
        <NavLink to="/program" className="cta-btn">
          Lihat Program Donasi
        </NavLink>
      </div>
    </div>
  );
}

export default CaraDonasi;
