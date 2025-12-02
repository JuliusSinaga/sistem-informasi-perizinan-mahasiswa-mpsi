import { useState, useEffect } from 'react';
import api from '../api';

export default function JamKolaboratif() {
  const [formData, setFormData] = useState({
    date: "",
    start_time: "",
    end_time: "",
    description: "",
    student_id: 1
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/collab-permissions");
      setHistory(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- VALIDASI WAKTU ---
    if (formData.end_time <= formData.start_time) {
      alert("Error: Waktu Selesai harus setelah Waktu Mulai!");
      return;
    }
    // ----------------------

    try {
      const payload = {
        ...formData,
        date: new Date(formData.date).toISOString()
      };
      
      await api.post("/collab-permissions", payload);
      alert("Pengajuan Berhasil!");
      
      setFormData({ date: "", start_time: "", end_time: "", description: "", student_id: 1 });
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert("Gagal mengajukan.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Tambahan Jam Kolaboratif</h2>
        <p className="text-sm text-gray-500 mb-6">Pengajuan perpanjangan waktu kerja kelompok.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Waktu Mulai</label>
              <input type="time" name="start_time" value={formData.start_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Waktu Selesai</label>
              <input type="time" name="end_time" value={formData.end_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Keterangan Kegiatan</label>
            <textarea name="description" rows="3" value={formData.description} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow mt-2">
            Ajukan Tambahan Jam
          </button>
        </form>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Riwayat Pengajuan</h3>
           <div className="space-y-3">
             {history.map((item) => (
                <div key={item.id} className="border-b pb-3">
                  <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-sm text-blue-900">{item.description}</p>
                        <p className="text-xs text-gray-500">{new Date(item.date).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-400">{item.start_time} - {item.end_time}</p>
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
             {history.length === 0 && <p className="text-center text-gray-400 text-sm">Belum ada data.</p>}
           </div>
        </div>
      </div>
    </div>
  );
}