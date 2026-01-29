import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Program from "./pages/Program";
import CaraDonasi from "./pages/CaraDonasi";
import Tentang from "./pages/Tentang";
import Kontak from "./pages/Kontak";
import Donasi from "./pages/Donasi";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/program" element={<Program />} />
        <Route path="/donasi/:slug" element={<Donasi />} />
        <Route path="/cara-donasi" element={<CaraDonasi />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
