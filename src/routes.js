import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import Program from './pages/Program';
import Beranda from './pages/Beranda';
import CaraDonasi from './pages/CaraDonasi';
import TentangKami from './pages/TentangKami';
import NotFound from './pages/NotFound';

function MainRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/beranda" element={<Beranda />} />
        <Route path="/program" element={<Program />} />
        <Route path="/cara-donasi" element={<CaraDonasi />} />
        <Route path="/tentang-kami" element={<TentangKami />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default MainRoutes;
