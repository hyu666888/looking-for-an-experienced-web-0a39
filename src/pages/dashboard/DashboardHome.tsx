import React, { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { UtensilsCrossed, BarChart3, Settings, QrCode, TrendingUp, ExternalLink } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/AuthContext'
import type { Restaurant } from '../../types'

const BASE = '/looking-for-an-experienced-web-0a39'

interface OutletContext {
  restaurant: Restaurant | null
}

const DashboardHome: React.FC = () => {
  const { user } = useAuth()
  const { restaurant } = useOutletContext<OutletContext>()
  const [stats, setStats] = useState({ items: 0, categories: 0, views: 0 })

  useEffect(() => {
    if (!restaurant) return

    const fetchStats = async () => {
      const [itemsRes, categoriesRes, viewsRes] = await Promise.all([
        supabase.from('menu_items').select('id', { count: 'exact', head: true }).eq('restaurant_id', restaurant.id),
        supabase.from('categories').select('id', { count: 'exact', head: true }).eq('restaurant_id', restaurant.id),
        supabase.from('page_views').select('id', { count: 'exact', head: true }).eq('restaurant_id', restaurant.id),
      ])
      setStats({
        items: itemsRes.count ?? 0,
        categories: categoriesRes.count ?? 0,
        views: viewsRes.count ?? 0,
      })
    }

    fetchStats()
  }, [restaurant])

  const publicMenuUrl = restaurant
    ? `${window.location.origin}${BASE}/menu/${restaurant.slug}`
    : ''

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-5xl mx-auto">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back{restaurant ? `, ${restaurant.name}` : ''}!
        </h1>
        <p className="text-gray-500 mt-1">
          {user?.email} &mdash; Here's an overview of your restaurant menu.
        </p>
      </div>

      {/* Subscription status banner */}
      {restaurant?.subscription_status === 'trial' && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-amber-800">You're on a free trial</p>
            <p className="text-sm text-amber-600">Upgrade to unlock all features and keep your menu live.</p>
          </div>
          <button
            onClick={() => alert('Stripe integration coming soon!')}
            className="flex-shrink-0 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg text-sm transition-colors"
          >
            Upgrade — $29/mo
          </button>
        </div>
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 text-primary-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Menu Items</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.items}</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Categories</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.categories}</p>
        </div>

        <div className="card col-span-2 sm:col-span-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-500">Total Views</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.views}</p>
        </div>
      </div>

      {/* Quick actions */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Link
          to={`${BASE}/dashboard/menu`}
          className="card hover:shadow-md transition-shadow flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <UtensilsCrossed className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Manage Menu</p>
            <p className="text-sm text-gray-500">Add or edit items and categories</p>
          </div>
        </Link>

        <Link
          to={`${BASE}/dashboard/analytics`}
          className="card hover:shadow-md transition-shadow flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">View Analytics</p>
            <p className="text-sm text-gray-500">See most popular items</p>
          </div>
        </Link>

        <Link
          to={`${BASE}/dashboard/settings`}
          className="card hover:shadow-md transition-shadow flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <QrCode className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">Get QR Code</p>
            <p className="text-sm text-gray-500">Download and print your QR code</p>
          </div>
        </Link>

        {restaurant && (
          <a
            href={publicMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card hover:shadow-md transition-shadow flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <ExternalLink className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">View Public Menu</p>
              <p className="text-sm text-gray-500 truncate">What your customers see</p>
            </div>
          </a>
        )}
      </div>
    </div>
  )
}

export default DashboardHome
