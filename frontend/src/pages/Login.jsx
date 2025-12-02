import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Pastikan path ini benar. Jika error gambar, cek folder assets.
import logoDel from "../assets/logo_itdel.jpg"; 
import api from "../api"; 

export default function Login() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log("1. Mengirim data login...", formData);
      
      const response = await api.post("/login", {
        username: formData.username,
        password: formData.password
      });

      console.log("2. Respon Server:", response.data);

      // Pastikan objek user ada
      if (!response.data || !response.data.user) {
        throw new Error("Format respon server tidak sesuai (user not found)");
      }

      const userData = response.data.user;

      // Simpan User di Browser
      localStorage.setItem("user", JSON.stringify(userData));
      
      // LOGIKA REDIRECT
      // .trim() membuang spasi tidak sengaja (misal: "dosen " jadi "dosen")
      const role = userData.role ? userData.role.toLowerCase().trim() : "";
      
      console.log("3. Role Terdeteksi:", role);

      if (role === "dosen") {
        console.log("-> Redirect ke Dashboard Dosen");
        navigate("/dashboard/validasi-dosen");
      } 
      else if (role === "admin") { // BAAK
        console.log("-> Redirect ke Dashboard BAAK");
        navigate("/dashboard/validasi-baak");
      } 
      else if (role === "keasramaan") {
        console.log("-> Redirect ke Dashboard Asrama");
        navigate("/dashboard/validasi-asrama");
      } 
      else if (role === "kemahasiswaan") {
        console.log("-> Redirect ke Dashboard Kemahasiswaan");
        navigate("/dashboard/validasi-kemahasiswaan");
      } 
      else {
        // Default Mahasiswa (jika role "mahasiswa" atau lainnya)
        console.log("-> Redirect ke Dashboard Mahasiswa");
        navigate("/dashboard/bermalam");
      }

    } catch (err) {
      console.error("Login Error:", err);
      // Cek apakah error dari response server (misal 401 Unauthorized)
      if (err.response) {
        setError(err.response.data.error || "Login Gagal: Username/Password Salah");
      } else if (err.request) {
        setError("Gagal terhubung ke server Backend. Pastikan 'go run main.go' menyala.");
      } else {
        setError("Terjadi kesalahan sistem.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-xl border border-slate-100 text-center">
        
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <img src={logoDel} alt="Logo Del" className="h-24 w-auto object-contain" />
          </div>
          <h1 className="text-xl font-bold text-blue-900">Sistem Perizinan Mahasiswa</h1>
          <p className="text-sm font-medium text-gray-500">Institut Teknologi Del</p>
        </div>

        <div className="border border-gray-200 p-6 rounded-lg shadow-sm bg-white">
          <h2 className="text-lg font-bold text-gray-800 mb-1">Masuk ke Akun Anda</h2>
          <p className="text-xs text-gray-400 mb-6">Silakan login untuk melanjutkan</p>

          {error && <div className="mb-4 p-3 text-xs text-red-700 bg-red-100 rounded border border-red-200">{error}</div>}

          <form onSubmit={handleLogin} className="space-y-5 text-left">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Username</label>
              <input 
                name="username" 
                type="text" 
                value={formData.username}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-slate-50 outline-none" 
                placeholder="Contoh: iss23010" 
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input 
                name="password" 
                type="password" 
                value={formData.password}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 bg-slate-50 outline-none" 
                placeholder="••••••••" 
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full text-white font-bold py-2.5 rounded-md shadow-md transition-all duration-200 
                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'}`}
            >
              {loading ? "Memproses..." : "Sign In"}
            </button>
          </form>
        </div>
        <p className="mt-8 text-xs text-gray-400">© 2025 Institut Teknologi Del. All rights reserved.</p>
      </div>
    </div>
  );
}