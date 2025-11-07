
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import { logout } from '../slices/authSlice.js';

export default function Dashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);

  useEffect(() => {
    (async () => {
      try {
        const [{ data: regData }, { data: evData }] = await Promise.all([
          api.get('/registrations/me'),
          api.get('/events'),
        ]);
        setRegistrations(regData.registrations || []);
        setEvents(evData.events || []);
      } catch {}
    })();
  }, []);

  function doLogout() {
    dispatch(logout());
    navigate('/login');
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{user?.email}</span>
          <button onClick={doLogout} className="bg-gray-200 px-3 py-1 rounded">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <h2 className="text-lg font-semibold mb-2">My Registrations</h2>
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
        </section>

        {user?.role === 'admin' && (
          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">Admin Tools</h2>
              <Link to="/admin/events/new" className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Create Event</Link>
            </div>
            <div className="space-y-3">
              {events.map((e) => (
                <div key={e._id} className="bg-white rounded shadow p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{e.title}</div>
                      <div className="text-sm text-gray-600">{new Date(e.date).toLocaleString()} · {e.location}</div>
                    </div>
                    <Link to={`/admin/events/${e._id}/edit`} className="text-sm bg-gray-200 px-3 py-1 rounded">Edit</Link>
                  </div>
                </div>
              ))}
              {events.length === 0 && <div className="text-gray-600">No events yet.</div>}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}


