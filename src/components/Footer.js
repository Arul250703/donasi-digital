import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h3>Donasi<span>Digital</span></h3>
          <p>
            Platform donasi digital terpercaya untuk menyalurkan bantuan
            secara cepat, aman, dan transparan.
          </p>
        </div>

        {/* Menu */}
        <div className="footer-menu">
          <h4>Menu</h4>
          <ul>
            <li><a href="/">Beranda</a></li>
            <li><a href="/program">Program Donasi</a></li>
            <li><a href="/cara-donasi">Cara Donasi</a></li>
            <li><a href="/tentang">Tentang Kami</a></li>
          </ul>
        </div>

        {/* Bantuan */}
        <div className="footer-support">
          <h4>Bantuan</h4>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/syarat">Syarat & Ketentuan</a></li>
            <li><a href="/privasi">Kebijakan Privasi</a></li>
          </ul>
        </div>

        {/* Kontak */}
        <div className="footer-contact">
          <h4>Kontak</h4>
          <p> dede.rifa_ti23@nusaputra.ac.id</p>
          <p>WhatsApp: 085720922297</p>

          <div className="footer-social">
            <span>🌐</span>
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Donasi Digital • All Rights Reserved</p>
      </div>
    </footer>
  );
}

export default Footer;
