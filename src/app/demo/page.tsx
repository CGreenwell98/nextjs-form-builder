'use client';

import { useState } from 'react';

interface DemoData {
  message: string;
  timestamp: string;
}

export default function DemoPage() {
  const [data, setData] = useState<DemoData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDemoData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/demo');
      
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Demo Page</h1>
          <p className="text-gray-600 mb-8">
            This is a sample Next.js page connected to an API route.
          </p>

          <button
            onClick={fetchDemoData}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            {loading ? 'Loading...' : 'Fetch Demo Data'}
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">Error: {error}</p>
            </div>
          )}

          {data && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h2 className="text-lg font-semibold text-green-900 mb-2">
                Response Data:
              </h2>
              <p className="text-green-800 mb-1">
                <strong>Message:</strong> {data.message}
              </p>
              <p className="text-green-800">
                <strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-indigo-600 font-bold mr-3">1.</span>
              <span>Click the button to fetch data from the demo API route</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 font-bold mr-3">2.</span>
              <span>The API route processes the request and returns JSON data</span>
            </li>
            <li className="flex items-start">
              <span className="text-indigo-600 font-bold mr-3">3.</span>
              <span>The page displays the response data in real-time</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
