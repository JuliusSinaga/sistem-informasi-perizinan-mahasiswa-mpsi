import axios from 'axios';

// Konfigurasi untuk LOCALHOST (HTTP, bukan HTTPS)
// Pastikan backend Go Anda berjalan di port 8080
const api = axios.create({
  baseURL: 'http://localhost:8080/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;