
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  async function load() {
    try {
      setLoading(true);
      const { data } = await api.get('/events', { params: { q: q || undefined, category: category || undefined, page } });
      setEvents(data.events || []);
      setPages(data.pages || 1);
    } catch (err) {
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/events/meta/categories/list');
        setCategories(data.categories || []);
      } catch {}
    })();
  }, []);

  useEffect(() => { load(); }, [q, category, page]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Upcoming Events</h1>
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} placeholder="Search events..." className="w-full md:w-1/2 border rounded px-3 py-2" />
        <select value={category} onChange={(e) => { setPage(1); setCategory(e.target.value); }} className="w-full md:w-1/3 border rounded px-3 py-2">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((e) => (
          <Link key={e._id} to={`/events/${e._id}`} className="block bg-white rounded shadow overflow-hidden">
            {e.image && (
              <img src={e.image} alt={e.title} className="w-full h-40 object-cover" />
            )}
            <div className="p-4">
              <h2 className="text-lg font-semibold">{e.title}</h2>
            <p className="text-sm text-gray-600">{new Date(e.date).toLocaleString()} · {e.location}</p>
              <p className="mt-2 line-clamp-2 text-gray-700">{e.description}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 mt-6">
        <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Prev</button>
        <div className="text-sm">Page {page} of {pages}</div>
        <button disabled={page >= pages} onClick={() => setPage((p) => Math.min(pages, p + 1))} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}


