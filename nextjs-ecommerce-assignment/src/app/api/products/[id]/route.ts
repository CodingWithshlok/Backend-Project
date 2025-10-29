import { NextRequest, NextResponse } from 'next/server';
import { updateProduct, getProductById } from '@/lib/db';

const ADMIN_KEY = process.env.ADMIN_KEY || 'secret123';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const key = request.headers.get('x-admin-key');
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const updates = await request.json();
  const updated = updateProduct(params.id, updates);
  if (!updated) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Revalidate ISR
  try {
    await fetch(`${process.env.NEXT_PUBLIC_URL}/api/revalidate?slug=${updated.slug}&secret=${ADMIN_KEY}`, { method: 'POST' });
  } catch (e) {}

  return NextResponse.json(updated);
}