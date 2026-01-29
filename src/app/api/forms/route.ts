import { NextResponse } from 'next/server';
import { listForms, createForm } from '@/lib/forms';

export async function GET() {
  const data = await listForms();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const created = await createForm(body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
