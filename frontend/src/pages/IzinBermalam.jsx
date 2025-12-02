import { useState, useEffect } from 'react';
import api from '../api';

export default function IzinBermalam() {
  const [formData, setFormData] = useState({
    start_date: "",
    end_date: "",
    destination: "",
    address: "",
    emergency_contact: "",
    student_id: 1 
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/night-permissions");
      setHistory(res.data.data);
    } catch (err) {
      console.error("Gagal mengambil riwayat", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- VALIDASI WAKTU ---
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);

    if (end < start) {
      alert("Error: Tanggal Selesai tidak boleh lebih awal dari Tanggal Mulai!");
      return; // Stop proses, jangan kirim ke backend
    }
    // ----------------------

    try {
      const payload = {
        ...formData,
        start_date: new Date(formData.start_date).toISOString(),
        end_date: new Date(formData.end_date).toISOString(),
      };

      await api.post("/night-permissions", payload);
      alert("Permohonan Berhasil Diajukan!");
      
      setFormData({ start_date: "", end_date: "", destination: "", address: "", emergency_contact: "", student_id: 1 });
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert("Gagal mengajukan permohonan.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Permohonan Izin Bermalam</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal Mulai</label>
              <input type="date" name="start_date" value={formData.start_date} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal Selesai</label>
              <input type="date" name="end_date" value={formData.end_date} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Lokasi Tujuan</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="Contoh: Medan" className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Alamat Lengkap</label>
            <textarea name="address" rows="3" value={formData.address} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Kontak Darurat</label>
            <input type="text" name="emergency_contact" value={formData.emergency_contact} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow mt-2">
            Ajukan Permohonan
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
                    <p className="font-semibold text-sm text-gray-800">{item.destination}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(item.start_date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                    item.status === 'Menunggu' ? 'bg-yellow-100 text-yellow-700' : 
                    item.status === 'Disetujui' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
            {history.length === 0 && <p className="text-sm text-gray-400 text-center">Belum ada riwayat.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}