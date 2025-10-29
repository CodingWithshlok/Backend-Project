import { getProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const products = await getProducts();
  const lowStock = products.filter(p => p.inventory < 10);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.inventory, 0);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Inventory Dashboard</h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded">
          <h3 className="font-semibold">Total Products</h3>
          <p className="text-2xl">{products.length}</p>
        </div>
        <div className="bg-red-100 p-4 rounded">
          <h3 className="font-semibold">Low Stock</h3>
          <p className="text-2xl">{lowStock.length}</p>
        </div>
        <div className="bg-green-100 p-4 rounded">
          <h3 className="font-semibold">Inventory Value</h3>
          <p className="text-2xl">${totalValue.toFixed(2)}</p>
        </div>
      </div>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Stock</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-t">
                <td className="px-4 py-2">{p.name}</td>
                <td className="px-4 py-2">{p.inventory}</td>
                <td className="px-4 py-2">
                  <span className={p.inventory < 5 ? 'text-red-600' : 'text-green-600'}>
                    {p.inventory < 5 ? 'Low' : 'In Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}