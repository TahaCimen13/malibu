export default function DeploymentPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">🚀 Deployment Guide</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            3 farklı yöntemle Vercel'e deploy et
          </p>
        </div>

        {/* Method 1: Git Integration */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">1️⃣ Git Integration (Önerilen)</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            GitHub, GitLab veya Bitbucket ile otomatik deploy
          </p>

          <div className="space-y-4">
            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                1
              </span>
              <div className="flex-1">
                <h3 className="font-bold mb-2">Repo oluştur</h3>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
{`git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main`}
                </pre>
              </div>
            </div>

            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                2
              </span>
              <div className="flex-1">
                <h3 className="font-bold mb-2">Vercel'e bağla</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                  <li>vercel.com/new adresine git</li>
                  <li>GitHub hesabını bağla</li>
                  <li>Repository'ni seç</li>
                  <li>Deploy butonuna bas</li>
                </ul>
              </div>
            </div>

            <div className="flex items-start">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                3
              </span>
              <div className="flex-1">
                <h3 className="font-bold mb-2">Otomatik deploy aktif!</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Her git push ile otomatik deploy olur. Preview URL'ler her PR için oluşturulur.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="font-semibold text-green-800 dark:text-green-200">
              ✅ Avantajlar: Otomatik, Preview URLs, Rollback kolaylığı
            </p>
          </div>
        </div>

        {/* Method 2: Vercel CLI */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">2️⃣ Vercel CLI</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Terminal'den direkt deploy
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="font-bold mb-2">Kurulum</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg">
{`npm install -g vercel`}
              </pre>
            </div>

            <div>
              <h3 className="font-bold mb-2">Deploy</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg">
{`cd your-project
vercel

# Production deploy
vercel --prod`}
              </pre>
            </div>

            <div>
              <h3 className="font-bold mb-2">Diğer komutlar</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg">
{`vercel env pull              # Env variables'ları indir
vercel logs                  # Logs göster
vercel domains add domain.com # Custom domain ekle
vercel remove                # Projeyi sil`}
              </pre>
            </div>
          </div>
        </div>

        {/* Method 3: Manual Upload */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">3️⃣ Manuel Upload</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Build output'u manuel yükle
          </p>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4">
{`npm run build
vercel --prebuilt`}
          </pre>

          <p className="text-sm text-gray-500">
            Not: Git integration kullanmanızı öneririz. Bu yöntem sadece özel durumlar için.
          </p>
        </div>

        {/* Environment Variables */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">🔐 Environment Variables</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-bold mb-2">Dashboard'dan ekle:</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                <li>Settings → Environment Variables</li>
                <li>Key-Value ekle</li>
                <li>Production/Preview/Development seç</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-2">CLI ile ekle:</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg">
{`vercel env add DATABASE_URL production
vercel env pull .env.local`}
              </pre>
            </div>
          </div>
        </div>

        {/* Domains */}
        <div className="mb-12 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-4">🌐 Custom Domain</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-bold mb-2">1. Domain ekle:</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg">
{`vercel domains add yourdomain.com`}
              </pre>
            </div>

            <div>
              <h3 className="font-bold mb-2">2. DNS ayarları:</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Domain sağlayıcınızda (GoDaddy, Namecheap, vs.) bu kayıtları ekle:
              </p>
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg">
                <p className="font-mono text-sm">A → 76.76.21.21</p>
                <p className="font-mono text-sm">CNAME → cname.vercel-dns.com</p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm">
                💡 Vercel otomatik SSL sertifikası ekler. HTTPS varsayılan olarak aktif!
              </p>
            </div>
          </div>
        </div>

        {/* Quick Reference */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">⚡ Hızlı Referans</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold mb-2">Temel Komutlar:</h3>
              <ul className="space-y-1 text-sm">
                <li>vercel - Deploy</li>
                <li>vercel --prod - Production</li>
                <li>vercel logs - Logs</li>
                <li>vercel env pull - Env vars</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">Linkler:</h3>
              <ul className="space-y-1 text-sm">
                <li><a href="https://vercel.com/docs" className="underline">Docs</a></li>
                <li><a href="https://vercel.com/dashboard" className="underline">Dashboard</a></li>
                <li><a href="https://vercel.com/support" className="underline">Support</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
