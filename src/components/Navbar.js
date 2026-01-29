import { NavLink } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          Donasi<span>Digital</span>
        </NavLink>

        {/* Hamburger (Mobile) */}
        <div
          className={`navbar-toggle ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Menu */}
        <ul className={`navbar-menu ${open ? "active" : ""}`}>
          <li><NavLink to="/" end onClick={() => setOpen(false)}>Beranda</NavLink></li>
          <li><NavLink to="/program" onClick={() => setOpen(false)}>Program Donasi</NavLink></li>
          <li><NavLink to="/cara-donasi" onClick={() => setOpen(false)}>Cara Donasi</NavLink></li>
          <li><NavLink to="/tentang" onClick={() => setOpen(false)}>Tentang Kami</NavLink></li>
          <li><NavLink to="/kontak" onClick={() => setOpen(false)}>Kontak</NavLink></li>

          {/* CTA versi mobile */}
          <li className="mobile-only">
            <NavLink to="/admin" className="navbar-btn-link">Admin</NavLink>
          </li>
        </ul>

        {/* CTA Desktop */}
        <div className="navbar-action desktop-only">
          <NavLink to="/admin" className="navbar-btn">Admin</NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
