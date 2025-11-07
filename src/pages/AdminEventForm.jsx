
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios.js';

export default function AdminEventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', date: '', location: '', category: '', capacity: 1, image: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        const e = data.event;
        setForm({
          title: e.title || '',
          description: e.description || '',
          date: e.date ? new Date(e.date).toISOString().slice(0, 16) : '',
          location: e.location || '',
          category: e.category || '',
          capacity: e.capacity || 1,
          image: e.image || '',
        });
      } catch (err) {
        setError('Failed to load event');
      }
    })();
  }, [id, isEdit]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === 'capacity' ? Number(value) : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = { ...form, date: new Date(form.date).toISOString() };
      if (isEdit) {
        await api.put(`/events/${id}`, payload);
      } else {
        await api.post('/events', payload);
      }
      navigate('/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">{isEdit ? 'Edit Event' : 'Create Event'}</h1>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="title" value={form.title} onChange={onChange} placeholder="Title" className="w-full border rounded px-3 py-2" />
        <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" className="w-full border rounded px-3 py-2 h-28" />
        <input type="datetime-local" name="date" value={form.date} onChange={onChange} className="w-full border rounded px-3 py-2" />
        <input name="location" value={form.location} onChange={onChange} placeholder="Location" className="w-full border rounded px-3 py-2" />
        <input name="category" value={form.category} onChange={onChange} placeholder="Category" className="w-full border rounded px-3 py-2" />
        <input type="number" min="1" name="capacity" value={form.capacity} onChange={onChange} placeholder="Capacity" className="w-full border rounded px-3 py-2" />
        <input name="image" value={form.image} onChange={onChange} placeholder="Image URL" className="w-full border rounded px-3 py-2" />
        <button disabled={busy} className="bg-blue-600 text-white px-4 py-2 rounded">{busy ? 'Saving...' : 'Save'}</button>
      </form>
    </div>
  );
}
