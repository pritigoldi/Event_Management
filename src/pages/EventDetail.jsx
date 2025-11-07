
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios.js';

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data.event);
      } catch (err) {
        setError('Failed to load event');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function register() {
    try {
      setBusy(true);
      setMsg('');
      const { data } = await api.post('/registrations', { eventId: id });
      if (data?.payment?.clientSecret) {
        setMsg('Registration created. Complete payment to confirm.');
      } else {
        setMsg('Registration confirmed.');
      }
    } catch (err) {
      setMsg(err.response?.data?.message || 'Registration failed');
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!event) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p className="text-gray-700 mt-2">{event.description}</p>
      <p className="text-gray-600 mt-2">{new Date(event.date).toLocaleString()} · {event.location}</p>
      {msg && <p className="mt-3 text-blue-700">{msg}</p>}
      <button disabled={busy} onClick={register} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
        {busy ? 'Processing...' : 'Register'}
      </button>
    </div>
  );
}


