import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";

// Halaman Mahasiswa
import IzinBermalam from "./pages/IzinBermalam";
import IzinKeluar from "./pages/IzinKeluar";
import PeminjamanRuangan from "./pages/PeminjamanRuangan";
import JamKolaboratif from "./pages/JamKolaboratif";

// Halaman Validator (Dosen, BAAK, dll)
import DashboardDosen from "./pages/DashboardDosen";
import DashboardBAAK from "./pages/DashboardBAAK";
import DashboardKeasramaan from "./pages/DashboardKeasramaan";
import DashboardKemahasiswaan from "./pages/DashboardKemahasiswaan";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Login sebagai Root */}
        <Route path="/" element={<Login />} />

        {/* Layout Dashboard (Wrapper untuk semua halaman fitur) */}
        <Route path="/dashboard" element={<Layout />}>
           
           {/* --- RUTE UNTUK MAHASISWA --- */}
           {/* Default redirect jika buka /dashboard langsung */}
           <Route index element={<Navigate to="bermalam" replace />} />
           
           <Route path="bermalam" element={<IzinBermalam />} />
           <Route path="keluar" element={<IzinKeluar />} />
           <Route path="ruangan" element={<PeminjamanRuangan />} />
           <Route path="kolaboratif" element={<JamKolaboratif />} />

           {/* --- RUTE UNTUK VALIDATOR (DOSEN, BAAK, DLL) --- */}
           <Route path="validasi-dosen" element={<DashboardDosen />} />
           <Route path="validasi-baak" element={<DashboardBAAK />} />
           <Route path="validasi-asrama" element={<DashboardKeasramaan />} />
           <Route path="validasi-kemahasiswaan" element={<DashboardKemahasiswaan />} />
           
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;