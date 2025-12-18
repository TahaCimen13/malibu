export default function TemplatesPage() {
  const templates = [
    {
      name: 'AI Chatbot',
      description: 'OpenAI + Next.js chat uygulaması',
      command: 'npx create-next-app -e ai-chatbot',
      features: ['OpenAI API', 'Streaming responses', 'Chat UI'],
      demo: 'https://chat.vercel.ai'
    },
    {
      name: 'Admin Dashboard',
      description: 'Full-featured admin panel',
      command: 'npx create-next-app -e admin-dashboard-template',
      features: ['Charts', 'Tables', 'Auth'],
      demo: 'https://vercel.com/templates/next.js/admin-dashboard-template'
    },
    {
      name: 'E-commerce',
      description: 'Commerce with Shopify/Stripe',
      command: 'npx create-next-app -e commerce',
      features: ['Product catalog', 'Cart', 'Checkout'],
      demo: 'https://demo.vercel.store'
    },
    {
      name: 'Blog / CMS',
      description: 'Blog with Contentful/Sanity',
      command: 'npx create-next-app -e blog-starter',
      features: ['MDX support', 'SEO', 'RSS feed'],
      demo: 'https://vercel.com/templates/next.js/blog-starter-kit'
    },
    {
      name: 'Portfolio',
      description: 'Personal portfolio template',
      command: 'npx create-next-app -e portfolio',
      features: ['Projects', 'About', 'Contact form'],
      demo: 'https://vercel.com/templates/next.js/nextjs-portfolio-pageview-counter'
    },
    {
      name: 'SaaS Starter',
      description: 'Full SaaS boilerplate',
      command: 'npx create-next-app -e saas-starter',
      features: ['Auth', 'Payments', 'Dashboard'],
      demo: 'https://vercel.com/templates/next.js/nextjs-subscription-payments'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">📦 Vercel Templates</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Hazır template'lerle hızlı başla
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template) => (
            <div key={template.name} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{template.description}</p>

              <div className="mb-4">
                <p className="text-sm font-semibold mb-2">Özellikler:</p>
                <div className="flex flex-wrap gap-2">
                  {template.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 mb-4">
                <code className="text-sm font-mono text-blue-600 dark:text-blue-400">
                  {template.command}
                </code>
              </div>

              <a
                href={template.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Demo Gör →
              </a>
            </div>
          ))}
        </div>

        {/* How to Use */}
        <div className="mt-12 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">💡 Nasıl Kullanılır?</h2>
          <ol className="space-y-3">
            <li className="flex items-start">
              <span className="font-bold mr-2">1.</span>
              <span>Yukarıdaki komutu kopyala ve terminalde çalıştır</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">2.</span>
              <span>Proje adı ver ve kurulumu tamamla</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">3.</span>
              <span>cd proje-adi && npm run dev</span>
            </li>
            <li className="flex items-start">
              <span className="font-bold mr-2">4.</span>
              <span>Template'i özelleştir ve Vercel'e deploy et!</span>
            </li>
          </ol>
        </div>

        {/* More Templates */}
        <div className="mt-8 text-center">
          <a
            href="https://vercel.com/templates"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:scale-105 transition"
          >
            Tüm Template'leri Gör (100+) →
          </a>
        </div>
      </div>
    </div>
  );
}
