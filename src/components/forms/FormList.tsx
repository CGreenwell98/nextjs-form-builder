'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Form } from '@/lib/forms';

export default function FormList() {
  const [forms, setForms] = useState<Form[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/forms');
      const data = await res.json();
      setForms(data);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div>Loading forms...</div>;

  return (
    <div className="space-y-4">
      {forms.map((f) => (
        <div key={f.id} className="p-4 border rounded flex items-center justify-between">
          <div>
            <div className="font-semibold">{f.title}</div>
            <div className="text-sm text-gray-500">{f.fields.length} fields</div>
          </div>
          <div className="flex gap-2">
            <Link href={`/forms/${f.id}/editor`} className="text-sm text-blue-600">Edit</Link>
            <Link href={`/forms/${f.id}/preview`} className="text-sm text-green-600">Preview</Link>
          </div>
        </div>
      ))}
      {forms.length === 0 && <div className="text-gray-600">No forms yet</div>}
    </div>
  );
}
