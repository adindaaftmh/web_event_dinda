import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error("Error loading events:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-5">
        <div className="text-center">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="p-5">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Daftar Kegiatan</h1>
        <p className="text-gray-600">Temukan dan daftar ke berbagai kegiatan menarik</p>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Belum ada kegiatan tersedia</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map(event => (
            <div key={event.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <Link to={`/events/${event.id}`} className="block">
                <h3 className="text-lg font-semibold text-blue-600 hover:text-blue-800 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                  {event.description}
                </p>
                <div className="space-y-1 text-sm text-gray-500">
                  <div className="flex items-center">
                    <span className="font-medium">📅 Mulai:</span>
                    <span className="ml-2">{new Date(event.start_at).toLocaleString('id-ID')}</span>
                  </div>
                  {event.end_at && (
                    <div className="flex items-center">
                      <span className="font-medium">🏁 Selesai:</span>
                      <span className="ml-2">{new Date(event.end_at).toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <span className="font-medium">📍 Lokasi:</span>
                    <span className="ml-2">{event.location}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium">👥 Max Peserta:</span>
                    <span className="ml-2">{event.max_participants} orang</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
