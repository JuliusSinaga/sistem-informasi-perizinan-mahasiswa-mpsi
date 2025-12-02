import { useState, useEffect } from 'react';
import api from '../api';

export default function IzinKeluar() {
  const [formData, setFormData] = useState({
    exit_date: "",
    exit_time: "",
    return_time: "",
    destination: "",
    reason: "",
    student_id: 1
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/exit-permissions");
      setHistory(res.data.data);
    } catch (err) {
      console.error("Gagal ambil data:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- VALIDASI WAKTU ---
    // Format input time adalah "HH:mm" (string), bisa langsung dibandingkan
    if (formData.return_time <= formData.exit_time) {
      alert("Error: Waktu Kembali harus setelah Waktu Keluar!");
      return;
    }
    // ----------------------

    try {
      const payload = {
        ...formData,
        exit_date: new Date(formData.exit_date).toISOString()
      };

      await api.post("/exit-permissions", payload);
      alert("Izin Keluar Berhasil Diajukan!");
      
      setFormData({ exit_date: "", exit_time: "", return_time: "", destination: "", reason: "", student_id: 1 });
      fetchHistory();

    } catch (err) {
      console.error(err);
      alert("Gagal mengajukan izin.");
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Permohonan Izin Keluar</h2>
        <p className="text-sm text-gray-500 mb-6">Formulir izin keluar kampus sebentar (Short Leave).</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Tanggal Keluar</label>
            <input type="date" name="exit_date" value={formData.exit_date} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Waktu Keluar</label>
              <input type="time" name="exit_time" value={formData.exit_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Waktu Kembali</label>
              <input type="time" name="return_time" value={formData.return_time} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Tujuan</label>
            <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="Contoh: ATM, Pasar" className="w-full p-2.5 border rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Keperluan</label>
            <textarea name="reason" rows="2" value={formData.reason} onChange={handleChange} className="w-full p-2.5 border rounded-lg" required></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow mt-2">
            Ajukan Izin Keluar
          </button>
        </form>
      </div>

      <div className="w-full lg:w-1/3">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Riwayat Izin Keluar</h3>
          <div className="space-y-3">
             {history.map((item) => (
               <div key={item.id} className="border-b pb-3">
                  <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-sm text-blue-900">{item.destination}</p>
                        <p className="text-xs text-gray-500">{new Date(item.exit_date).toLocaleDateString()}</p>
                        <p className="text-xs text-gray-400">{item.exit_time} - {item.return_time}</p>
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