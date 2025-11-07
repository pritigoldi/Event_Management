
import { useEffect, useState } from 'react';
import api from '../api/axios.js';

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/registrations/me');
        setRegistrations(data.registrations || []);
      } catch {}
    })();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">My Registrations</h1>
      <div className="space-y-3">
        {registrations.map((r) => (
          <div key={r.id} className="bg-white rounded shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{r.event?.title}</div>
                <div className="text-sm text-gray-600">{new Date(r.event?.date).toLocaleString()} · {r.event?.location}</div>
              </div>
              <div className="text-sm">Status: <span className="font-medium">{r.paymentStatus}</span></div>
            </div>
          </div>
        ))}
        {registrations.length === 0 && <div className="text-gray-600">No registrations yet.</div>}
      </div>
    </div>
  );
}
