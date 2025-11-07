
import { Link, Outlet } from 'react-router-dom';

export default function VendorDashboard() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Vendor</h1>
      <div className="flex items-center gap-3 mb-6 text-sm">
        <Link className="bg-gray-200 px-3 py-1 rounded" to="/vendor">Main</Link>
        <Link className="bg-gray-200 px-3 py-1 rounded" to="/vendor/items">Your Items</Link>
        <Link className="bg-gray-200 px-3 py-1 rounded" to="/vendor/items/new">Add New Item</Link>
        <Link className="bg-gray-200 px-3 py-1 rounded" to="/vendor/transactions">Transactions</Link>
      </div>
      <Outlet />
    </div>
  );
}


