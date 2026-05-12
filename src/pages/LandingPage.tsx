import React from 'react'
import { Link } from 'react-router-dom'
import {
  QrCode, BarChart3, Settings, Smartphone, CheckCircle,
  ChevronRight, Utensils, Star, Zap
} from 'lucide-react'

const BASE = '/looking-for-an-experienced-web-0a39'

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Utensils className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-gray-900 text-lg">MenuMaster</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={`${BASE}/login`}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to={`${BASE}/signup`}
                className="btn-primary text-sm px-4 py-2"
              >
                Get started free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-amber-600 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              Trusted by 500+ restaurants worldwide
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Beautiful Digital Menus<br />
              <span className="text-yellow-300">Powered by QR Codes</span>
            </h1>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Create stunning digital menus for your restaurant in minutes. Share with a QR code, update prices instantly, and delight your customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={`${BASE}/signup`}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-50 transition-colors text-lg shadow-lg"
              >
                Start for free <ChevronRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/30 transition-colors text-lg"
              >
                See how it works
              </a>
            </div>
          </div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-8">
              Loved by restaurants of all sizes
            </p>
            <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
              {['Bella Italia', 'Spice Garden', 'The Burger Co', 'Ocean Grill', 'Café Noir'].map(name => (
                <span key={name} className="text-lg font-bold text-gray-400">{name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Everything you need to manage your menu
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              From creating categories to tracking what's popular, MenuMaster has you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <QrCode className="w-6 h-6" />,
                title: 'Instant QR Code',
                description: 'Generate a QR code for your restaurant instantly. Print it, display it at tables, or share it on social media.',
                color: 'bg-blue-100 text-blue-600',
              },
              {
                icon: <Smartphone className="w-6 h-6" />,
                title: 'Mobile-First Design',
                description: 'Your customers view menus on their phones. Our public menu pages are optimized for mobile browsing.',
                color: 'bg-green-100 text-green-600',
              },
              {
                icon: <Settings className="w-6 h-6" />,
                title: 'Easy Management',
                description: 'Add, edit, or remove items in seconds. Update prices, toggle availability, and reorder categories effortlessly.',
                color: 'bg-primary-100 text-primary-600',
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: 'Menu Analytics',
                description: 'See which items and categories are most viewed. Make data-driven decisions about your menu.',
                color: 'bg-purple-100 text-purple-600',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Real-time Updates',
                description: "Sold out of the catch of the day? Mark it unavailable in seconds. Changes appear instantly on your menu.",
                color: 'bg-yellow-100 text-yellow-600',
              },
              {
                icon: <CheckCircle className="w-6 h-6" />,
                title: 'No App Required',
                description: 'Customers see your menu in their browser. No app download required — just scan and browse.',
                color: 'bg-pink-100 text-pink-600',
              },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.color} mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Up and running in minutes
            </h2>
            <p className="text-xl text-gray-500">Three simple steps to your digital menu</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create your account', desc: 'Sign up with your email and add your restaurant name. Done in 30 seconds.' },
              { step: '02', title: 'Build your menu', desc: 'Add categories and menu items with photos, descriptions, and prices.' },
              { step: '03', title: 'Share your QR code', desc: 'Download your unique QR code and place it on tables, windows, or social media.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 text-white text-2xl font-extrabold rounded-2xl mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-gray-500">No hidden fees. No per-item charges. Just one low monthly price.</p>
          </div>

          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-3xl shadow-xl border-2 border-primary-500 overflow-hidden">
              <div className="bg-primary-500 p-6 text-center text-white">
                <div className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                  Most Popular
                </div>
                <h3 className="text-2xl font-bold mb-1">Pro Plan</h3>
                <p className="text-white/80 text-sm">Everything you need for your restaurant</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-8">
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-2xl font-bold text-gray-500">$</span>
                    <span className="text-6xl font-extrabold text-gray-900">29</span>
                    <span className="text-gray-500 mb-2">/month</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-2">14-day free trial included</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {[
                    'Unlimited menu items',
                    'Unlimited categories',
                    'Custom QR code',
                    'Menu analytics',
                    'Mobile-optimized menu',
                    'Real-time updates',
                    'Priority support',
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => alert('Stripe integration coming soon! Sign up to try for free during the trial period.')}
                  className="w-full btn-primary py-4 text-base"
                >
                  Subscribe — $29/month
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">
                  Cancel anytime. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-500 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
            Ready to modernize your menu?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Join hundreds of restaurants already using MenuMaster to delight their customers.
          </p>
          <Link
            to={`${BASE}/signup`}
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-50 transition-colors text-lg shadow-lg"
          >
            Get started for free <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary-500 rounded-md flex items-center justify-center">
                <Utensils className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-white">MenuMaster</span>
            </div>
            <p className="text-sm">&copy; {new Date().getFullYear()} MenuMaster. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link to={`${BASE}/login`} className="hover:text-white transition-colors">Sign in</Link>
              <Link to={`${BASE}/signup`} className="hover:text-white transition-colors">Sign up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
