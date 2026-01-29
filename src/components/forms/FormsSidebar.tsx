'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Form } from '@/lib/forms';

export default function FormsSidebar({ selectedId }: { selectedId?: string }) {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/forms');
      const data = await res.json();
      setForms(data || []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <aside className="w-72 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Forms</h3>
        <Link
          href="/forms/new/editor"
          className="inline-flex items-center gap-2 bg-yellow-400 text-black px-3 py-1 rounded"
        >
          + Create
        </Link>
      </div>

      <div className="space-y-3">
        {forms.map((f) => (
          <Link
            key={f.id}
            href={`/forms/${f.id}/editor`}
            className={`block p-3 border rounded-lg hover:shadow-sm transition-colors ${selectedId === f.id ? 'ring-2 ring-indigo-300' : ''}`}
          >
            <div className="h-20 bg-gray-100 rounded mb-2 flex items-center justify-center text-sm text-gray-400">Preview</div>
            <div className="font-medium">{f.title || 'Untitled'}</div>
            <div className="text-sm text-gray-500">{f.fields.length} fields</div>
          </Link>
        ))}

        {forms.length === 0 && <div className="text-gray-600">No forms yet</div>}
      </div>
    </aside>
  );
}
