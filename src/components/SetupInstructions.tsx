import React from 'react'
import { Database, ExternalLink, Copy, CheckCircle } from 'lucide-react'
import { useState } from 'react'

const SetupInstructions: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-amber-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-2xl mb-4">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Setup Required</h1>
          <p className="text-gray-600">
            MenuMaster needs Supabase credentials to work. Follow the steps below to get started.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900 text-lg mb-1">Quick Setup Guide</h2>
            <p className="text-sm text-gray-500">Configure your Supabase project in 3 steps</p>
          </div>

          <div className="divide-y divide-gray-100">
            {/* Step 1 */}
            <div className="p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Create a Supabase project</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Go to supabase.com, create a free account, and start a new project.
                  </p>
                  <a
                    href="https://supabase.com/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Open Supabase Dashboard <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Run the database schema</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    In your Supabase project, go to <strong>SQL Editor</strong> and paste the contents of{' '}
                    <code className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono">supabase/schema.sql</code>{' '}
                    from this repo, then click Run.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm">3</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Add environment variables</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Copy your project URL and anon key from <strong>Project Settings → API</strong>.
                    Create a <code className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono">.env.local</code> file:
                  </p>
                  <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm relative group">
                    <button
                      onClick={() => copyToClipboard('VITE_SUPABASE_URL=https://your-project.supabase.co\nVITE_SUPABASE_ANON_KEY=your-anon-key', 'env')}
                      className="absolute top-3 right-3 p-1.5 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 transition-colors"
                    >
                      {copied === 'env' ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <div className="text-green-400">VITE_SUPABASE_URL=<span className="text-yellow-300">https://your-project.supabase.co</span></div>
                    <div className="text-green-400">VITE_SUPABASE_ANON_KEY=<span className="text-yellow-300">your-anon-key</span></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Then run <code className="bg-gray-100 px-1 py-0.5 rounded font-mono">npm run dev</code> and refresh the page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          MenuMaster — Restaurant Menu Management Platform
        </p>
      </div>
    </div>
  )
}

export default SetupInstructions
