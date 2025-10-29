'use client';

import { useState, useEffect } from 'react';
import AdminForm from '@/components/AdminForm';

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const adminKey = process.env.NEXT_PUBLIC_ADMIN_KEY || 'secret123';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  const handleSubmit = async (productData: any, id?: string) => {
    const headers = { 
      'x-admin-key': adminKey, 
      'Content-Type': 'application/json' 
    };
    let url = '/api/products';
    let method = 'POST';
    if (id) {
      url = `/api/products/${id}`;
      method = 'PUT';
    }
    await fetch(url, { method, headers, body: JSON.stringify(productData) });
    fetchProducts();
  };

  if (loading) return <p className="container mx-auto p-6">Loading...</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
      <AdminForm onSubmit={handleSubmit} />
      <h2 className="text-xl font-semibold mt-8 mb-4">All Products</h2>
      <div className="space-y-4">
        {products.map((p: any) => (
          <div key={p.id} className="bg-gray-50 p-4 rounded flex justify-between items-start">
            <div>
              <strong>{p.name}</strong> - ${p.price} ({p.inventory} in stock)
            </div>
            <AdminForm product={p} onSubmit={(data) => handleSubmit(data, p.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}