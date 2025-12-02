import { useState, useEffect } from 'react';
import api from '../api';

export default function PeminjamanRuangan() {
  const [formData, setFormData] = useState({
    org_name: "",
    pic_name: "",
    pic_contact: "",
    room_name: "",
    booking_date: "",
    start_time: "",
    end_time: "",
    participants: 0,
    activity_detail: "",
    student_id: 1 
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/room-bookings");
      setHistory(res.data.data);
    } catch (err) {
      console.error("Gagal ambil data:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ 
      ...formData, 
      [name]: name === 'participants' ? parseInt(value) : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- VALIDASI WAKTU ---
    if (formData.end_time <= formData.start_time) {
      alert("Error: Waktu Selesai peminjaman harus setelah Waktu Mulai!");
      return;
    }
    // ----------------------

    try {
      const payload = {
        ...formData,
        booking_date: new Date(formData.booking_date).toISOString()
      };

      await api.post("/room-bookings", payload);
      alert("Peminjaman Ruangan Berhasil Diajukan!");
      
      setFormData({
        org_name: "", pic_name: "", pic_contact: "", room_name: "",
        booking_date: "", start_time: "", end_time: "", 
        participants: 0, activity_detail: "", student_id: 1
      });
      fetchHistory();

    } catch (err) {
      console.error(err);
      alert("Gagal mengajukan peminjaman. Cek koneksi backend.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Peminjaman Ruangan</h2>
        <p className="text-sm text-gray-500 mb-6">Formulir peminjaman fasilitas kampus.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Organisasi/Kepanitiaan</label>
            <input type="text" name="org_name" value={formData.org_name} onChange={handleChange} placeholder="Contoh: BEM, HIMSI" className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nama Penanggung Jawab</label>
              <input type="text" name="pic_name" value={formData.pic_name} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Kontak PJ</label>
              <input type="text" name="pic_contact" value={formData.pic_contact} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Request Ruangan</label>
            <select name="room_name" value={formData.room_name} onChange={handleChange} className="w-full p-2.5 border rounded-lg bg-white" required>
                <option value="">Pilih Ruangan...</option>
                <option value="Ruang 722">Ruang 722</option>
                <option value="Auditorium">Auditorium</option>
                <option value="Lapangan Hijau">Lapangan Hijau</option>
                <option value="GD 913">GD 913</option>
            </select>
          </div>

          <div className="grid grid-cols-3 gap-3">
             <div className="col-span-3 sm:col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal</label>
                <input type="date" name="booking_date" value={formData.booking_date} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
             </div>
             <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Mulai</label>
                <input type="time" name="start_time" value={formData.start_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
             </div>
             <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Selesai</label>
                <input type="time" name="end_time" value={formData.end_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
             </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Perkiraan Jumlah Peserta</label>
            <input type="number" name="participants" value={formData.participants} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Keperluan/Kegiatan</label>
            <textarea name="activity_detail" rows="2" value={formData.activity_detail} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow mt-2">
            Ajukan Peminjaman
          </button>
        </form>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Riwayat Peminjaman</h3>
           <div className="space-y-3">
             {history.map((item) => (
                <div key={item.id} className="border-b pb-3">
                  <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-sm text-blue-900">{item.room_name}</p>
                        <p className="text-xs text-gray-500">{item.org_name}</p>
                        <p className="text-xs text-gray-400">{new Date(item.booking_date).toLocaleDateString()}</p>
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        item.status === 'Menunggu' ? 'bg-yellow-100 text-yellow-700' :
                        item.status === 'Disetujui' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                  </div>
                </div>
             ))}
             {history.length === 0 && <p className="text-center text-gray-400 text-sm">Belum ada pengajuan.</p>}
           </div>
        </div>
      </div>
    </div>
  );
}