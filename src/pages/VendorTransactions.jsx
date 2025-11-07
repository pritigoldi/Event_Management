
import { useEffect, useState } from 'react';
import api from '../api/axios.js';

export default function VendorTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/vendor/transactions');
      setTransactions(data.transactions || []);
    })();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Transactions</h2>
      <div className="space-y-3">
        {transactions.map((t, idx) => (
          <div key={idx} className="bg-white rounded shadow p-4">
            <div className="text-sm text-gray-600">Transaction #{idx + 1}</div>
          </div>
        ))}
        {transactions.length === 0 && <div className="text-gray-600">No transactions yet.</div>}
      </div>
    </div>
  );
}


