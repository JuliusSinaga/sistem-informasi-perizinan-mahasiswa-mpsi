import { useState, useEffect } from "react";
import api from "../api";
import { CheckCircle, XCircle } from "lucide-react";

export default function DashboardDosen() {
  const [nightPermits, setNightPermits] = useState([]);
  const [exitPermits, setExitPermits] = useState([]);

  const fetchData = async () => {
    try {
      // Dosen memvalidasi Izin Bermalam & Izin Keluar
      const resNight = await api.get("/night-permissions");
      const resExit = await api.get("/exit-permissions");
      
      setNightPermits(resNight.data.data.filter(r => r.status === "Menunggu"));
      setExitPermits(resExit.data.data.filter(r => r.status === "Menunggu"));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAction = async (type, id, status) => {
    if (!confirm(`Ubah status menjadi ${status}?`)) return;
    try {
      await api.put(`/permissions/${type}/${id}/status`, { status });
      alert("Status berhasil diperbarui!");
      fetchData();
    } catch (err) {
      alert("Gagal memproses.");
    }
  };

  return (
    <div className="space-y-8">
      {/* TABEL 1: IZIN BERMALAM */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h2 className="text-xl font-bold text-blue-900 mb-4">Validasi Izin Bermalam (Wali)</h2>
         {nightPermits.length === 0 ? <p className="text-gray-500">Tidak ada data.</p> : (
           <table className="w-full text-left">
             <thead className="bg-gray-50 border-b"><tr><th className="p-3">Tujuan</th><th className="p-3">Tanggal</th><th className="p-3 text-center">Aksi</th></tr></thead>
             <tbody>
               {nightPermits.map(req => (
                 <tr key={req.id} className="border-b">
                   <td className="p-3"><b>{req.destination}</b><br/><span className="text-xs">{req.reason}</span></td>
                   <td className="p-3 text-sm">{new Date(req.start_date).toLocaleDateString()}</td>
                   <td className="p-3 flex justify-center gap-2">
                     <button onClick={() => handleAction("night", req.id, "Disetujui")} className="text-green-600"><CheckCircle/></button>
                     <button onClick={() => handleAction("night", req.id, "Ditolak")} className="text-red-600"><XCircle/></button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         )}
      </div>

      {/* TABEL 2: IZIN KELUAR */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h2 className="text-xl font-bold text-blue-900 mb-4">Validasi Izin Keluar</h2>
         {exitPermits.length === 0 ? <p className="text-gray-500">Tidak ada data.</p> : (
           <table className="w-full text-left">
             <thead className="bg-gray-50 border-b"><tr><th className="p-3">Tujuan</th><th className="p-3">Waktu</th><th className="p-3 text-center">Aksi</th></tr></thead>
             <tbody>
               {exitPermits.map(req => (
                 <tr key={req.id} className="border-b">
                   <td className="p-3"><b>{req.destination}</b><br/><span className="text-xs">{req.reason}</span></td>
                   <td className="p-3 text-sm">{req.exit_time} - {req.return_time}</td>
                   <td className="p-3 flex justify-center gap-2">
                     <button onClick={() => handleAction("exit", req.id, "Disetujui")} className="text-green-600"><CheckCircle/></button>
                     <button onClick={() => handleAction("exit", req.id, "Ditolak")} className="text-red-600"><XCircle/></button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         )}
      </div>
    </div>
  );
}