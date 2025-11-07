
export default function VendorMain() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white rounded shadow p-4">
        <div className="text-sm text-gray-600">Your Items</div>
        <div className="text-2xl font-semibold">Manage inventory</div>
      </div>
      <div className="bg-white rounded shadow p-4">
        <div className="text-sm text-gray-600">Add New Item</div>
        <div className="text-2xl font-semibold">Create products</div>
      </div>
      <div className="bg-white rounded shadow p-4">
        <div className="text-sm text-gray-600">Transactions</div>
        <div className="text-2xl font-semibold">View history</div>
      </div>
    </div>
  );
}


