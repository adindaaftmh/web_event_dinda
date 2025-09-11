import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api, { getCsrf } from "../api";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/api/events/${id}`)
      .then(res => setEvent(res.data))
      .catch(err => {
        console.error("Error loading event:", err);
        alert("Event tidak ditemukan");
        navigate('/');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  async function daftar() {
    const user = localStorage.getItem('user');
    if (!user) {
      alert("Silakan login terlebih dahulu untuk mendaftar kegiatan");
      navigate('/login');
      return;
    }

    setRegistering(true);
    try {
      await getCsrf();
      const res = await api.post(`/api/events/${id}/register`);
      alert(res.data.message || "Pendaftaran berhasil, cek email untuk token 10 digit.");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Silakan login terlebih dahulu");
        navigate('/login');
      } else if (err.response) {
        alert("Error: " + err.response.data.message);
      } else {
        alert("Network error");
      }
    } finally {
      setRegistering(false);
    }
  }

  if (loading) {
    return (
      <div className="p-5">
        <div className="text-center">Loading event details...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="p-5">
        <div className="text-center">
          <p className="text-red-500">Event tidak ditemukan</p>
          <Link to="/" className="text-blue-600 hover:underline">Kembali ke daftar kegiatan</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <div className="mb-4">
        <Link to="/" className="text-blue-600 hover:underline">← Kembali ke daftar kegiatan</Link>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{event.title}</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-3">Deskripsi</h2>
            <p className="text-gray-700 leading-relaxed">{event.description}</p>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Detail Kegiatan</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <span className="font-medium w-20">📅 Mulai:</span>
                  <span>{new Date(event.start_at).toLocaleString('id-ID')}</span>
                </div>
                {event.end_at && (
                  <div className="flex items-center">
                    <span className="font-medium w-20">🏁 Selesai:</span>
                    <span>{new Date(event.end_at).toLocaleString('id-ID')}</span>
                  </div>
                )}
                <div className="flex items-center">
                  <span className="font-medium w-20">📍 Lokasi:</span>
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-20">👥 Kapasitas:</span>
                  <span>{event.max_participants} peserta</span>
                </div>
              </div>
            </div>

            <button 
              onClick={daftar} 
              disabled={registering}
              className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 font-semibold transition-colors"
            >
              {registering ? "Mendaftar..." : "Daftar Kegiatan"}
            </button>
            
            <p className="text-xs text-gray-500 text-center">
              * Anda akan menerima token konfirmasi via email setelah mendaftar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
