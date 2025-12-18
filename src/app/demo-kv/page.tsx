'use client';

import { useState, useEffect } from 'react';

export default function KVDemoPage() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchCount = async () => {
    try {
      const res = await fetch('/demo-kv/api');
      const data = await res.json();
      setCount(data.count);
      setLoading(false);
    } catch (error) {
      setMessage('Error loading count');
      setLoading(false);
    }
  };

  const increment = async () => {
    setLoading(true);
    try {
      const res = await fetch('/demo-kv/api', { method: 'POST' });
      const data = await res.json();
      setCount(data.count);
      setMessage('✅ Incremented!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      setMessage('❌ Error');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCount();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-20 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">⚡ Vercel KV Demo</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Redis-compatible key-value store
          </p>
        </div>

        {/* Counter Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-6">Ziyaretçi Sayacı</h2>

            {loading ? (
              <div className="text-6xl font-bold text-gray-400 animate-pulse">...</div>
            ) : (
              <div className="text-8xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                {count || 0}
              </div>
            )}

            <button
              onClick={increment}
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-bold text-lg hover:scale-105 transition disabled:opacity-50"
            >
              {loading ? 'Loading...' : '➕ Artır'}
            </button>

            {message && (
              <div className="mt-4 text-lg font-semibold">
                {message}
              </div>
            )}
          </div>
        </div>

        {/* Setup Instructions */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold mb-4">🔧 Kurulum Gerekli</h3>
          <p className="mb-4">Bu özelliği kullanmak için Vercel KV database oluşturman gerekiyor:</p>

          <div className="space-y-3">
            <div className="bg-white dark:bg-gray-900 rounded p-3">
              <p className="font-bold mb-1">1. Dashboard'dan KV oluştur:</p>
              <a
                href="https://vercel.com/dashboard/stores"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                https://vercel.com/dashboard/stores
              </a>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded p-3">
              <p className="font-bold mb-1">2. Projeye bağla:</p>
              <code className="text-sm">Select "malibu" project</code>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded p-3">
              <p className="font-bold mb-1">3. Environment variables otomatik eklenir</p>
              <code className="text-sm">KV_REST_API_URL, KV_REST_API_TOKEN</code>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded p-3">
              <p className="font-bold mb-1">4. Redeploy:</p>
              <code className="text-sm">git push origin main</code>
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">💻 Kod</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import { kv } from '@vercel/kv';

// Get count
const count = await kv.get('visitor-count') || 0;

// Increment
await kv.incr('visitor-count');`}
          </pre>
        </div>
      </div>
    </div>
  );
}
