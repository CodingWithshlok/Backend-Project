'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/types';

interface Props {
  product?: Product;
  onSubmit: (data: Partial<Product>) => void;
}

export default function AdminForm({ product, onSubmit }: Props) {
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    price: 0,
    category: '',
    inventory: 0,
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        category: product.category,
        inventory: product.inventory,
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
    if (!product) setForm({ name: '', slug: '', description: '', price: 0, category: '', inventory: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded space-y-2">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-1" required />
      <input name="slug" value={form.slug} onChange={handleChange} placeholder="Slug" className="w-full p-1" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full p-1" />
      <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" className="w-full p-1" required />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full p-1" required />
      <input name="inventory" type="number" value={form.inventory} onChange={handleChange} placeholder="Inventory" className="w-full p-1" required />
      <button type="submit" className="bg-blue-500 text-white px-4 py-1 rounded">{product ? 'Update' : 'Add'}</button>
    </form>
  );
}