import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

const SECRET = process.env.ADMIN_KEY || 'secret123';

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');
  const secret = searchParams.get('secret');

  if (secret !== SECRET) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  if (slug) {
    revalidatePath(`/products/${slug}`);
  }
  revalidatePath('/');

  return NextResponse.json({ revalidated: true, slug });
}