import { NextResponse } from 'next/server';
import { getForm, updateForm, deleteForm } from '@/lib/forms';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const form = await getForm(params.id);
  if (!form) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(form);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const updated = await updateForm(params.id, body);
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const ok = await deleteForm(params.id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ success: true });
}
