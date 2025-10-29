import fs from 'fs';
import path from 'path';
import { Product } from '@/types';

const DB_PATH = path.join(process.cwd(), 'data', 'products.json');

export function getProducts(): Product[] {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

export function getProductBySlug(slug: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.id === id);
}

export function saveProducts(products: Product[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
}

export function addProduct(product: Omit<Product, 'id' | 'lastUpdated'>): Product {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    lastUpdated: new Date().toISOString(),
  };
  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...updates,
    lastUpdated: new Date().toISOString(),
  };
  saveProducts(products);
  return products[index];
}