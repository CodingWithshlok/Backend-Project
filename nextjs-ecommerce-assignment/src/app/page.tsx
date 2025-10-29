import ProductList from '@/components/ProductList';
import { getProducts } from '@/lib/db';

export const revalidate = 3600; // Rebuild every hour

export default async function Home() {
  const products = await getProducts(); // Await add kiya for async

  return (
    <main className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>
      <ProductList initialProducts={products} />
    </main>
  );
}