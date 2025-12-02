import { useState, useEffect } from "react";
import api from "../api";
import { CheckCircle, XCircle } from "lucide-react";

export default function DashboardKeasramaan() {
  const [nightPermits, setNightPermits] = useState([]);
  const [collabPermits, setCollabPermits] = useState([]);

  const fetchData = async () => {
    try {
      const resNight = await api.get("/night-permissions");
      const resCollab = await api.get("/collab-permissions");
      
      setNightPermits(resNight.data.data.filter(r => r.status === "Menunggu"));
      setCollabPermits(resCollab.data.data.filter(r => r.status === "Menunggu"));
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAction = async (type, id, status) => {
    if (!confirm(`Proses izin ini (${status})?`)) return;
    try {
      await api.put(`/permissions/${type}/${id}/status`, { status });
      alert("Berhasil!"); fetchData();
    } catch (err) { alert("Gagal."); }
  };

  return (
    <div className="space-y-8">
      {/* TABEL 1: IZIN BERMALAM (SISI ASRAMA) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h2 className="text-xl font-bold text-blue-900 mb-4">Izin Bermalam (Cek Asrama)</h2>
         {nightPermits.length === 0 ? <p className="text-gray-500">Nihil.</p> : (
           <table className="w-full text-left">
             <thead className="bg-gray-50 border-b"><tr><th className="p-3">Nama/Tujuan</th><th className="p-3">Tanggal</th><th className="p-3 text-center">Aksi</th></tr></thead>
             <tbody>
               {nightPermits.map(req => (
                 <tr key={req.id} className="border-b">
                   <td className="p-3"><b>Mahasiswa {req.student_id}</b><br/>{req.destination}</td>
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

      {/* TABEL 2: JAM KOLABORATIF */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h2 className="text-xl font-bold text-blue-900 mb-4">Tambahan Jam Kolaboratif</h2>
         {collabPermits.length === 0 ? <p className="text-gray-500">Nihil.</p> : (
           <table className="w-full text-left">
             <thead className="bg-gray-50 border-b"><tr><th className="p-3">Kegiatan</th><th className="p-3">Waktu</th><th className="p-3 text-center">Aksi</th></tr></thead>
             <tbody>
               {collabPermits.map(req => (
                 <tr key={req.id} className="border-b">
                   <td className="p-3"><b>{req.description}</b></td>
                   <td className="p-3 text-sm">{req.start_time} - {req.end_time}</td>
                   <td className="p-3 flex justify-center gap-2">
                     <button onClick={() => handleAction("collab", req.id, "Disetujui")} className="text-green-600"><CheckCircle/></button>
                     <button onClick={() => handleAction("collab", req.id, "Ditolak")} className="text-red-600"><XCircle/></button>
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