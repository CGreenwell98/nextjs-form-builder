import Link from 'next/link';
import FormList from '@/components/forms/FormList';

export default function FormsPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Forms</h1>
          <Link
            href="/forms/new/editor"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            New Form
          </Link>
        </header>

        <FormList />
      </div>
    </div>
  );
}
