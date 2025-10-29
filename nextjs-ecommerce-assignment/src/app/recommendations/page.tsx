import WishlistButton from '@/components/WishlistButton';
import { getProducts } from '@/lib/db';

export default async function Recommendations() {
  const products = await getProducts().filter(p => p.inventory > 0).slice(0, 3);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Recommended For You</h1>
      <div className="grid grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="border rounded-lg p-4">
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-green-600">${product.price}</p>
            <WishlistButton productId={product.id} />
          </div>
        ))}
      </div>
    </div>
  );
}