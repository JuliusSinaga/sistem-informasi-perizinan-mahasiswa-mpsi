import { Outlet, Link, useLocation } from "react-router-dom";
// --- PERBAIKAN DI SINI: Menambahkan Home dan Users ke dalam import ---
import { 
  LogOut, 
  Moon, 
  DoorOpen, 
  Building, 
  Clock, 
  ClipboardCheck, 
  Home,   // <--- INI YANG SEBELUMNYA HILANG
  Users   // <--- INI JUGA PERLU DITAMBAHKAN
} from "lucide-react";

import logoDel from "../assets/logo_itdel.jpg"; 
import { useEffect, useState } from "react";

export default function Layout() {
  const location = useLocation();
  
  // Berikan nilai default yang aman agar tidak error jika localStorage kosong
  const [user, setUser] = useState({ name: "Pengguna", username: "-", role: "mahasiswa" });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Gagal parsing user data:", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
  };

  // 1. MENU MAHASISWA
  const studentTabs = [
    { name: "Izin Bermalam", path: "/dashboard/bermalam", icon: <Moon size={18} /> },
    { name: "Izin Keluar", path: "/dashboard/keluar", icon: <DoorOpen size={18} /> },
    { name: "Peminjaman Ruangan", path: "/dashboard/ruangan", icon: <Building size={18} /> },
    { name: "Jam Kolaboratif", path: "/dashboard/kolaboratif", icon: <Clock size={18} /> },
  ];

  // 2. MENU DOSEN
  const dosenTabs = [
    { name: "Validasi Izin", path: "/dashboard/validasi-dosen", icon: <ClipboardCheck size={18} /> },
  ];

  // 3. MENU BAAK (Admin)
  const baakTabs = [
    { name: "Validasi Ruangan", path: "/dashboard/validasi-baak", icon: <ClipboardCheck size={18} /> },
  ];

  // 4. MENU ASRAMA
  const asramaTabs = [
    { name: "Validasi Asrama", path: "/dashboard/validasi-asrama", icon: <Home size={18} /> },
  ];

  // 5. MENU KEMAHASISWAAN
  const kemahasiswaanTabs = [
    { name: "Validasi Kegiatan", path: "/dashboard/validasi-kemahasiswaan", icon: <Users size={18} /> },
  ];

  // Logika Pemilihan Menu Berdasarkan Role
  let tabs = studentTabs; // Default
  const role = user?.role ? user.role.toLowerCase().trim() : "";

  if (role === "dosen") tabs = dosenTabs;
  else if (role === "admin") tabs = baakTabs;
  else if (role === "keasramaan") tabs = asramaTabs;
  else if (role === "kemahasiswaan") tabs = kemahasiswaanTabs;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header Biru */}
      <header className="bg-blue-900 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden p-1">
            <img 
              src={logoDel} 
              alt="Logo Del" 
              className="w-full h-full object-contain" 
            />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">Sistem Perizinan</h1>
            <p className="text-xs opacity-80">Institut Teknologi Del</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs opacity-80">{user.username}</p>
          </div>
          <Link 
            to="/" 
            onClick={handleLogout}
            className="bg-blue-800 px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 text-sm transition"
          >
            <LogOut size={16} /> Keluar
          </Link>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-6xl mx-auto p-6">
        {/* Tab Navigasi */}
        <div className="flex flex-wrap gap-2 border-b mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${
                location.pathname.includes(tab.path)
                  ? "bg-white border-b-2 border-blue-600 text-blue-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.icon} {tab.name}
            </Link>
          ))}
        </div>

        {/* Area isi halaman berubah di sini */}
        <Outlet />
      </main>
    </div>
  );
}