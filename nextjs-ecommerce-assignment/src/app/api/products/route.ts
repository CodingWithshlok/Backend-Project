import { NextRequest, NextResponse } from 'next/server';
import { getProducts, addProduct } from '@/lib/db';
import { Product } from '@/types';

const ADMIN_KEY = process.env.ADMIN_KEY || 'secret123';

export async function GET() {
  const products = getProducts();
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  const key = request.headers.get('x-admin-key');
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body: Omit<Product, 'id' | 'lastUpdated'> = await request.json();
  const newProduct = addProduct(body);

  // Trigger ISR revalidation
  try {
    await fetch(`${process.env.NEXT_PUBLIC_URL}/api/revalidate?slug=${body.slug}&secret=${ADMIN_KEY}`, { method: 'POST' });
  } catch (e) {}

  return NextResponse.json(newProduct, { status: 201 });
}