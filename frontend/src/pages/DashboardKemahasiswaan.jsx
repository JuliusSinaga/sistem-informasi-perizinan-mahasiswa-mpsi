import { useState, useEffect } from "react";
import api from "../api";
import { CheckCircle, XCircle } from "lucide-react";

export default function DashboardKemahasiswaan() {
  const [bookings, setBookings] = useState([]);

  const fetchData = async () => {
    try {
      const res = await api.get("/room-bookings");
      setBookings(res.data.data.filter(r => r.status === "Menunggu"));
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAction = async (id, status) => {
    if (!confirm(`Validasi kegiatan ini sebagai ${status}?`)) return;
    try {
      await api.put(`/permissions/room/${id}/status`, { status });
      alert("Berhasil!"); fetchData();
    } catch (err) { alert("Gagal."); }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Validasi Kegiatan Mahasiswa</h2>
      {bookings.length === 0 ? <p className="text-gray-500 text-center">Tidak ada pengajuan ruangan baru.</p> : (
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4">Organisasi</th>
              <th className="p-4">Ruangan & Acara</th>
              <th className="p-4">Peserta</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="p-4 font-bold">{item.org_name}<br/><span className="font-normal text-xs text-gray-500">PJ: {item.pic_name}</span></td>
                <td className="p-4">
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-bold">{item.room_name}</span>
                  <p className="text-sm mt-1">{item.activity_detail}</p>
                </td>
                <td className="p-4">{item.participants} Org</td>
                <td className="p-4 flex justify-center gap-2">
                    <button onClick={() => handleAction(item.id, "Disetujui")} className="text-green-600"><CheckCircle/></button>
                    <button onClick={() => handleAction(item.id, "Ditolak")} className="text-red-600"><XCircle/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}