'use client';

import { useState } from 'react';

export default function DatabasePage() {
  const [activeTab, setActiveTab] = useState('postgres');

  const databases = {
    postgres: {
      icon: '🐘',
      name: 'Vercel Postgres',
      description: 'Serverless Postgres database',
      setup: [
        'vercel postgres create',
        'npm install @vercel/postgres',
        'Veritaban bilgileri otomatik .env eklenir'
      ],
      code: `import { sql } from '@vercel/postgres';

// Veri ekleme
await sql\`
  INSERT INTO users (name, email)
  VALUES (\${name}, \${email})
\`;

// Veri okuma
const { rows } = await sql\`
  SELECT * FROM users
  WHERE email = \${email}
\`;`,
      features: ['Otomatik backups', 'Connection pooling', 'SSL encryption', 'Analytics']
    },
    kv: {
      icon: '⚡',
      name: 'Vercel KV',
      description: 'Redis-compatible key-value store',
      setup: [
        'vercel kv create',
        'npm install @vercel/kv',
        'Hızlı cache için ideal'
      ],
      code: `import { kv } from '@vercel/kv';

// Set value
await kv.set('user:123', {
  name: 'John',
  email: 'john@example.com'
});

// Get value
const user = await kv.get('user:123');

// Expire after 1 hour
await kv.setex('session:abc', 3600, { userId: 123 });

// Increment counter
await kv.incr('page:views');`,
      features: ['Global replication', 'Sub-millisecond latency', 'TTL support', 'Pub/Sub']
    },
    blob: {
      icon: '📦',
      name: 'Vercel Blob',
      description: 'Object storage for files',
      setup: [
        'vercel blob create',
        'npm install @vercel/blob',
        'Image, video, PDF upload için'
      ],
      code: `import { put, del, list } from '@vercel/blob';

// Upload file
const blob = await put('avatar.png', file, {
  access: 'public',
});

console.log(blob.url);
// https://xxx.public.blob.vercel-storage.com/avatar.png

// List blobs
const { blobs } = await list();

// Delete blob
await del(blob.url);`,
      features: ['CDN integration', 'Auto-optimization', 'Access control', 'Unlimited storage']
    }
  };

  const useCases = {
    postgres: ['User management', 'E-commerce products', 'Blog posts', 'Form data'],
    kv: ['Session storage', 'Rate limiting', 'Cache', 'Real-time data'],
    blob: ['User avatars', 'Product images', 'PDFs', 'Videos']
  };

  const current = databases[activeTab as keyof typeof databases];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">💾 Vercel Database</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            3 farklı database çözümü - Postgres, KV (Redis), Blob
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 justify-center">
          {Object.keys(databases).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                activeTab === key
                  ? 'bg-blue-500 text-white'
                  : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {databases[key as keyof typeof databases].icon}{' '}
              {databases[key as keyof typeof databases].name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-2">{current.icon} {current.name}</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{current.description}</p>

          {/* Setup */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">🚀 Kurulum</h3>
            <div className="space-y-3">
              {current.setup.map((step, i) => (
                <div key={i} className="flex items-start">
                  <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 flex-shrink-0">
                    {i + 1}
                  </span>
                  <code className="bg-gray-100 dark:bg-gray-900 px-3 py-2 rounded flex-1">
                    {step}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Code Example */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">💻 Örnek Kod</h3>
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
              <code>{current.code}</code>
            </pre>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">✨ Özellikler</h3>
            <div className="grid grid-cols-2 gap-3">
              {current.features.map((feature) => (
                <div key={feature} className="flex items-center">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div>
            <h3 className="text-xl font-bold mb-4">🎯 Ne Zaman Kullanılır?</h3>
            <div className="flex flex-wrap gap-2">
              {useCases[activeTab as keyof typeof useCases].map((useCase) => (
                <span
                  key={useCase}
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-lg"
                >
                  {useCase}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">📊 Karşılaştırma</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b dark:border-gray-700">
                  <th className="text-left p-3">Özellik</th>
                  <th className="text-center p-3">Postgres</th>
                  <th className="text-center p-3">KV</th>
                  <th className="text-center p-3">Blob</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b dark:border-gray-700">
                  <td className="p-3">Kullanım</td>
                  <td className="text-center p-3">Structured data</td>
                  <td className="text-center p-3">Cache/Sessions</td>
                  <td className="text-center p-3">Files/Media</td>
                </tr>
                <tr className="border-b dark:border-gray-700">
                  <td className="p-3">Hız</td>
                  <td className="text-center p-3">🟢 Fast</td>
                  <td className="text-center p-3">🟢 Ultra Fast</td>
                  <td className="text-center p-3">🟡 Medium</td>
                </tr>
                <tr className="border-b dark:border-gray-700">
                  <td className="p-3">Fiyat</td>
                  <td className="text-center p-3">$0.25/GB</td>
                  <td className="text-center p-3">$0.25/GB</td>
                  <td className="text-center p-3">$0.15/GB</td>
                </tr>
                <tr>
                  <td className="p-3">Free Tier</td>
                  <td className="text-center p-3">256 MB</td>
                  <td className="text-center p-3">256 MB</td>
                  <td className="text-center p-3">500 MB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Resources */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="https://vercel.com/docs/storage/vercel-postgres"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-center"
          >
            📚 Postgres Docs
          </a>
          <a
            href="https://vercel.com/docs/storage/vercel-kv"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-center"
          >
            📚 KV Docs
          </a>
          <a
            href="https://vercel.com/docs/storage/vercel-blob"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition text-center"
          >
            📚 Blob Docs
          </a>
        </div>
      </div>
    </div>
  );
}
