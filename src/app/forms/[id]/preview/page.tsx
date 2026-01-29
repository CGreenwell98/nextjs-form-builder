import type { Form } from '@/lib/forms';

export default async function PreviewPage({ params }: { params: { id: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/forms/${params.id}`, { cache: 'no-store' });
  const form: Form = await res.json();

  if (!form || (form as any).error) {
    return <div className="p-8">Form not found</div>;
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Preview: {form.title}</h1>

        <form className="space-y-4">
          {form.fields.map((f) => (
            <div key={f.id}>
              <label className="block text-sm font-medium mb-1">{f.label}</label>
              {f.type === 'text' && <input className="w-full border px-2 py-2 rounded" />}
              {f.type === 'number' && <input type="number" className="w-full border px-2 py-2 rounded" />}
              {f.type === 'textarea' && <textarea className="w-full border px-2 py-2 rounded" />}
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
    </div>
  );
}
