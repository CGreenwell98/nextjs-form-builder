'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Form, Field } from '@/lib/forms';
import FormsSidebar from '@/components/forms/FormsSidebar';

type Params = { params: Promise<{ id: string }> };

export default function FormEditor({ params }: Params) {
  const { id } = use(params);
  const router = useRouter();
  const [form, setForm] = useState<Form>({ id, title: '', fields: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (id === 'new') {
        setForm({ id: `form-${Date.now()}`, title: '', fields: [] });
        setLoading(false);
        return;
      }
      const res = await fetch(`/api/forms/${id}`);
      if (res.ok) {
        const data = await res.json();
        setForm(data);
      }
      setLoading(false);
    })();
  }, [id]);

  const addField = (type: Field['type']) => {
    const f: Field = { id: uuidv4(), label: 'New field', type };
    setForm((s) => ({ ...s, fields: [...s.fields, f] }));
  };

  const updateField = (fid: string, patch: Partial<Field>) => {
    setForm((s) => ({
      ...s,
      fields: s.fields.map((f) => (f.id === fid ? { ...f, ...patch } : f)),
    }));
  };

  const removeField = (fid: string) => {
    setForm((s) => ({ ...s, fields: s.fields.filter((f) => f.id !== fid) }));
  };

  const save = async () => {
    if (id === 'new') {
      const res = await fetch('/api/forms', { method: 'POST', body: JSON.stringify({ title: form.title, fields: form.fields }), headers: { 'Content-Type': 'application/json' } });
      if (res.ok) {
        const created = await res.json();
        router.push(`/forms/${created.id}/editor`);
      }
    } else {
      const res = await fetch(`/api/forms/${id}`, { method: 'PUT', body: JSON.stringify(form), headers: { 'Content-Type': 'application/json' } });
      if (res.ok) {
        router.refresh();
      }
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-[280px_1fr_380px] gap-6 p-6">
        <FormsSidebar selectedId={form.id} />

        <main className="bg-white p-6 rounded shadow">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{id === 'new' ? 'New Form' : `Edit: ${form.title || 'Untitled'}`}</h1>
            <div className="flex gap-2">
              <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
              <button onClick={() => router.push('/forms')} className="px-3 py-1 border rounded">Back</button>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium">Title</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-1 w-full border px-2 py-2 rounded" />
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Fields</h2>
              <div className="flex gap-2">
                <button onClick={() => addField('text')} className="px-2 py-1 border rounded">Text</button>
                <button onClick={() => addField('textarea')} className="px-2 py-1 border rounded">Textarea</button>
                <button onClick={() => addField('number')} className="px-2 py-1 border rounded">Number</button>
                <button onClick={() => addField('checkbox')} className="px-2 py-1 border rounded">Checkbox</button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {form.fields.map((f) => (
                <div key={f.id} className="p-3 border rounded flex items-start gap-3">
                  <div className="flex-1">
                    <input value={f.label} onChange={(e) => updateField(f.id, { label: e.target.value })} className="w-full border px-2 py-1 rounded" />
                    <div className="mt-2 text-sm text-gray-600">Type: {f.type}</div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button onClick={() => removeField(f.id)} className="text-red-600">Remove</button>
                  </div>
                </div>
              ))}
              {form.fields.length === 0 && <div className="text-gray-600">No fields yet</div>}
            </div>
          </div>
        </main>

        <aside className="bg-white p-6 rounded shadow">
          <h3 className="text-lg font-semibold mb-4">Choose a Form to start editing</h3>
          <div className="border rounded p-4 bg-gray-50">
            <div className="mb-4 text-sm text-gray-600">Live Preview</div>
            <form className="space-y-4">
              {form.fields.map((f) => (
                <div key={f.id}>
                  {f.type !== 'checkbox' && <label className="block text-sm font-medium mb-1">{f.label}</label>}
                  {f.type === 'text' && <input className="w-full border px-2 py-2 rounded" placeholder={f.label} />}
                  {f.type === 'number' && <input type="number" className="w-full border px-2 py-2 rounded" placeholder={f.label} />}
                  {f.type === 'textarea' && <textarea className="w-full border px-2 py-2 rounded" placeholder={f.label} />}
                  {f.type === 'checkbox' && (
                    <div className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">{f.label}</span>
                    </div>
                  )}
                </div>
              ))}

              <div>
                <button type="button" className="px-4 py-2 bg-blue-600 text-white rounded">Submit (demo)</button>
              </div>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
}
