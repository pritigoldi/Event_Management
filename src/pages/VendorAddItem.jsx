
import { useState } from 'react';
import api from '../api/axios.js';

export default function VendorAddItem() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState('draft');
  const [message, setMessage] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setMessage('');
    try {
      await api.post('/vendor/items', { name, description, price: Number(price), status });
      setMessage('Item created.');
      setName(''); setDescription(''); setPrice(0); setStatus('draft');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create item');
    }
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Add New Item</h2>
      <form onSubmit={onSubmit} className="space-y-3 bg-white rounded shadow p-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full border rounded px-3 py-2" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full border rounded px-3 py-2 h-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="w-full border rounded px-3 py-2" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">Request Item: mark status as "pending" to request approval.</div>
        <div className="text-sm text-gray-600">View Product: after creation, go to "Your Items" to view.</div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
        {message && <div className="text-sm mt-2">{message}</div>}
      </form>
    </div>
  );
}


