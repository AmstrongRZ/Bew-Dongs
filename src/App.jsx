import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PilihKelas from "./pages/PilihKelas";
import Keranjang from "./pages/Keranjang";
import DataDiri from "./pages/DataDiri";
import Pembayaran from "./pages/Pembayaran";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pilih-kelas/:classId" element={<PilihKelas />} />
      <Route path="/keranjang" element={<Keranjang />} />
      <Route path="/data-diri" element={<DataDiri />} />
      <Route path="/pembayaran" element={<Pembayaran />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
