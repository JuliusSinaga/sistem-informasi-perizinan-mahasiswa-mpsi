import { useState, useEffect } from "react";
import api from "../api";
import { CheckCircle, XCircle } from "lucide-react";

export default function DashboardBAAK() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/room-bookings");
      
      // --- PERBAIKAN DI SINI ---
      // Sebelumnya kita melakukan filter: 
      // const pending = res.data.data.filter(r => r.status === "Menunggu");
      
      // Sekarang kita tampilkan SEMUA data agar terlihat (Debug Mode)
      console.log("Data dari backend:", res.data.data); // Cek di Console Browser (F12)
      setBookings(res.data.data); 
      
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleAction = async (id, status) => {
    if (!confirm(`Ubah status peminjaman ini menjadi ${status}?`)) return;
    try {
      await api.put(`/permissions/room/${id}/status`, { status });
      alert("Data berhasil diproses!");
      fetchBookings();
    } catch (err) {
      alert("Gagal memproses.");
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Validasi Peminjaman Ruangan</h2>
      
      {bookings.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">Tidak ada data peminjaman di database.</p>
          <button onClick={fetchBookings} className="mt-4 text-blue-600 underline">Refresh Data</button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-4 font-semibold text-gray-700">Organisasi</th>
                <th className="p-4 font-semibold text-gray-700">Ruangan & Kegiatan</th>
                <th className="p-4 font-semibold text-gray-700">Waktu</th>
                <th className="p-4 font-semibold text-gray-700">Status</th>
                <th className="p-4 font-semibold text-gray-700 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{item.org_name}</p>
                    <p className="text-xs text-gray-500">PJ: {item.pic_name}</p>
                  </td>
                  <td className="p-4">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-bold">{item.room_name}</span>
                    <p className="text-sm text-gray-600 mt-1">{item.activity_detail}</p>
                    <p className="text-xs text-gray-400">Peserta: {item.participants} org</p>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {new Date(item.booking_date).toLocaleDateString()} <br/>
                    <span className="font-mono text-xs">{item.start_time} - {item.end_time}</span>
                  </td>
                  <td className="p-4">
                     <span className={`text-xs font-bold px-2 py-1 rounded ${
                        item.status === 'Menunggu' ? 'bg-yellow-100 text-yellow-700' :
                        item.status === 'Disetujui' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => handleAction(item.id, "Disetujui")} className="text-green-600 hover:bg-green-50 p-2 rounded" title="Setujui"><CheckCircle /></button>
                      <button onClick={() => handleAction(item.id, "Ditolak")} className="text-red-600 hover:bg-red-50 p-2 rounded" title="Tolak"><XCircle /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}