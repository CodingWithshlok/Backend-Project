import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/db';

export const revalidate = 60;

export async function generateStaticParams() {
  const { getProducts } = await import('@/lib/db');
  const products = getProducts();
  return products.map(p => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <div className="container mx-auto p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.category}</p>
        <p className="text-2xl font-bold text-green-600 mt-4">${product.price}</p>
        <p className="mt-4">{product.description}</p>
        <p className="mt-4">
          <strong>Stock:</strong>{' '}
          <span className={product.inventory < 5 ? 'text-red-600' : 'text-green-600'}>
            {product.inventory} left
          </span>
        </p>
        <p className="text-sm text-gray-500 mt-6">
          Last updated: {new Date(product.lastUpdated).toLocaleString()}
        </p>
      </div>
    </div>
  );
}