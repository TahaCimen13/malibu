'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [copied, setCopied] = useState('');

  const copyCommand = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  const features = [
    {
      icon: '🚀',
      title: 'Deployment',
      description: 'Git push ile otomatik deploy',
      link: '/deployment'
    },
    {
      icon: '💾',
      title: 'Database',
      description: 'Postgres, KV, Blob örnekleri',
      link: '/database'
    },
    {
      icon: '📦',
      title: 'Templates',
      description: 'AI chat, admin panel, blog',
      link: '/templates'
    },
    {
      icon: '⚡',
      title: 'KV Demo',
      description: 'Çalışan database örneği',
      link: '/demo-kv',
      badge: '🔴 LIVE'
    },
    {
      icon: '🤖',
      title: 'AI Chat',
      description: 'OpenAI GPT ile konuş',
      link: '/demo-chat',
      badge: '🔴 LIVE'
    },
    {
      icon: '📞',
      title: 'Contact',
      description: 'İletişim formu',
      link: '/contact'
    },
  ];

  const quickCommands = [
    { id: 'create', cmd: 'npx create-next-app@latest', desc: 'Yeni Next.js projesi' },
    { id: 'deploy', cmd: 'vercel', desc: 'Vercel\'e deploy et' },
    { id: 'postgres', cmd: 'vercel postgres create', desc: 'Postgres database oluştur' },
    { id: 'kv', cmd: 'vercel kv create', desc: 'KV database oluştur' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero */}
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Vercel Öğrenme Platformu 🎓
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Template'leri dene, database öğren, deploy et - hepsi uygulamalı!
        </p>

        {/* Quick Commands */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-12">
          <h2 className="text-lg font-bold mb-4 text-left">⚡ Hızlı Komutlar</h2>
          <div className="space-y-3">
            {quickCommands.map((item) => (
              <div key={item.id} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                <div className="flex-1 text-left">
                  <code className="text-sm font-mono text-blue-600 dark:text-blue-400 block">
                    {item.cmd}
                  </code>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
                <button
                  onClick={() => copyCommand(item.cmd, item.id)}
                  className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm transition"
                >
                  {copied === item.id ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Ne Öğreneceksin?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.link}
              className="block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 relative"
            >
              {feature.badge && (
                <span className="absolute top-3 right-3 text-xs font-bold px-2 py-1 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-200 rounded-full">
                  {feature.badge}
                </span>
              )}
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Current Project Info */}
      <div className="max-w-5xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white shadow-xl">
          <h2 className="text-2xl font-bold mb-4">📍 Bu Proje Hakkında</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="font-bold mb-2">Teknolojiler:</h3>
              <ul className="space-y-1 text-sm">
                <li>✅ Next.js 16 (App Router)</li>
                <li>✅ TypeScript</li>
                <li>✅ Tailwind CSS</li>
                <li>✅ Edge Runtime</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">Özellikler:</h3>
              <ul className="space-y-1 text-sm">
                <li>✅ API Routes (Edge)</li>
                <li>✅ Middleware</li>
                <li>✅ Dark Mode</li>
                <li>✅ Deploy hazır</li>
              </ul>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm mb-2">Deploy için:</p>
            <code className="text-sm font-mono">
              git add . && git commit -m "init" && vercel
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
