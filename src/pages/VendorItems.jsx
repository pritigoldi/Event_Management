
import { useEffect, useState } from 'react';
import api from '../api/axios.js';

export default function VendorItems() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState('draft');

  async function load() {
    const { data } = await api.get('/vendor/items');
    setItems(data.items || []);
  }

  useEffect(() => { load(); }, []);

  async function insertItem(e) {
    e.preventDefault();
    await api.post('/vendor/items', { name, description, price: Number(price), status });
    setName(''); setDescription(''); setPrice(0); setStatus('draft');
    load();
  }

  async function deleteItem(id) {
    await api.delete(`/vendor/items/${id}`);
    setItems((prev) => prev.filter((i) => i._id !== id));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-lg font-semibold mb-2">Your Items</h2>
        <div className="space-y-3">
          {items.map((i) => (
            <div key={i._id} className="bg-white rounded shadow p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{i.name}</div>
                  <div className="text-sm text-gray-600">${i.price?.toFixed(2)} · {i.status}</div>
                </div>
                <button onClick={() => deleteItem(i._id)} className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded">Delete</button>
              </div>
              {i.description && <p className="text-sm text-gray-700 mt-2">{i.description}</p>}
            </div>
          ))}
          {items.length === 0 && <div className="text-gray-600">No items yet.</div>}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Insert Item</h2>
        <form onSubmit={insertItem} className="space-y-3 bg-white rounded shadow p-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full border rounded px-3 py-2" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full border rounded px-3 py-2 h-24" />
          <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="w-full border rounded px-3 py-2" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Item</button>
        </form>
      </div>
    </div>
  );
}


