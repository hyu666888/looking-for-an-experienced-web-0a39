/**
 * Public Menu Page
 *
 * This page displays the public-facing menu for a restaurant.
 * The restaurant is identified by its slug in the URL: /menu/:slug
 *
 * Subdomain support (future):
 * To switch from path-based (/menu/pizza-palace) to subdomain detection
 * (pizza-palace.menumaster.com), replace the useParams() slug lookup with:
 *
 *   const slug = window.location.hostname.split('.')[0]
 *   // e.g. "pizza-palace" from "pizza-palace.menumaster.com"
 *
 * Then fetch the restaurant by slug as usual. Remove the :slug route param.
 */

import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Utensils, MapPin, AlertCircle } from 'lucide-react'
import { getRestaurant, getCategories, getItems, recordView } from '../lib/db'
import type { Restaurant, Category, MenuItem } from '../types'

const BASE = '/looking-for-an-experienced-web-0a39'

const PublicMenu: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [viewedItems, setViewedItems] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (slug) {
      fetchMenu()
    }
  }, [slug])

  const fetchMenu = () => {
    if (!slug) return
    setLoading(true)

    try {
      // Find restaurant by slug from localStorage
      const rest = getRestaurant()

      if (!rest || rest.slug !== slug) {
        setNotFound(true)
        setLoading(false)
        return
      }

      setRestaurant(rest)

      // Record overall page view
      recordView({ menu_item_id: null, category_id: null })

      // Load categories and items
      const cats = getCategories().sort((a, b) => a.position - b.position)
      const its = getItems()
        .filter(i => i.available)
        .sort((a, b) => a.position - b.position)

      setCategories(cats)
      setItems(its)
      if (cats.length > 0) {
        setActiveCategory(cats[0].id)
      }
    } finally {
      setLoading(false)
    }
  }

  const recordItemView = (item: MenuItem, categoryId: string | null) => {
    if (viewedItems.has(item.id)) return
    setViewedItems(prev => new Set([...prev, item.id]))
    recordView({ menu_item_id: item.id, category_id: categoryId })
  }

  const recordCategoryView = (categoryId: string) => {
    recordView({ menu_item_id: null, category_id: categoryId })
  }

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId)
    recordCategoryView(catId)
    const el = document.getElementById(`cat-${catId}`)
    if (el) {
      const offset = 140
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  const getItemsForCategory = (catId: string) =>
    items.filter(i => i.category_id === catId)

  const itemsWithoutCategory = items.filter(i => !i.category_id)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-500">Loading menu...</p>
        </div>
      </div>
    )
  }

  if (notFound || !restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Menu not found</h1>
          <p className="text-gray-500 mb-6">
            The menu you're looking for doesn't exist or may have been moved.
          </p>
          <Link to={`${BASE}/`} className="btn-primary">
            Back to MenuMaster
          </Link>
        </div>
      </div>
    )
  }

  const hasCategories = categories.length > 0
  const hasItems = items.length > 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Local demo notice */}
      <div className="bg-amber-50 border-b border-amber-200 text-amber-700 text-xs text-center py-2 px-4">
        This is a local demo — data is stored in this browser only. For a live menu your customers can view, contact us to upgrade.
      </div>

      {/* Restaurant Header */}
      <div className="bg-gradient-to-br from-primary-500 to-amber-600 text-white">
        <div className="max-w-2xl mx-auto px-4 py-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
            <Utensils className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold mb-2">{restaurant.name}</h1>
          {restaurant.description && (
            <p className="text-white/90 text-base max-w-sm mx-auto leading-relaxed">
              {restaurant.description}
            </p>
          )}
          <div className="flex items-center justify-center gap-1 mt-3 text-white/70 text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Digital Menu</span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      {hasCategories && (
        <div className="sticky top-0 z-20 bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-2xl mx-auto px-4">
            <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Menu Content */}
      <div className="max-w-2xl mx-auto px-4 py-6 pb-16">
        {!hasItems ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Utensils className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Menu coming soon</h3>
            <p className="text-gray-400">This restaurant is still setting up their menu.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Categorized items */}
            {categories.map(cat => {
              const catItems = getItemsForCategory(cat.id)
              if (catItems.length === 0) return null
              return (
                <section key={cat.id} id={`cat-${cat.id}`}>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-primary-500 rounded-full" />
                    {cat.name}
                  </h2>
                  <div className="space-y-3">
                    {catItems.map(item => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        onView={() => recordItemView(item, cat.id)}
                      />
                    ))}
                  </div>
                </section>
              )
            })}

            {/* Uncategorized items */}
            {itemsWithoutCategory.length > 0 && (
              <section id="cat-uncategorized">
                {hasCategories && (
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-6 bg-gray-400 rounded-full" />
                    Other
                  </h2>
                )}
                <div className="space-y-3">
                  {itemsWithoutCategory.map(item => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onView={() => recordItemView(item, null)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-8 border-t border-gray-200 bg-white">
        <p className="text-xs text-gray-400">
          Powered by{' '}
          <Link to={`${BASE}/`} className="text-primary-500 hover:text-primary-600 font-medium">
            MenuMaster
          </Link>
        </p>
      </div>
    </div>
  )
}

interface MenuItemCardProps {
  item: MenuItem
  onView: () => void
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onView }) => {
  const [imgError, setImgError] = useState(false)

  // Track view when the card becomes visible
  useEffect(() => {
    const timer = setTimeout(() => {
      onView()
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex gap-4 p-4 hover:shadow-md transition-shadow">
      {item.photo_url && !imgError && (
        <div className="flex-shrink-0">
          <img
            src={item.photo_url}
            alt={item.name}
            className="w-24 h-24 rounded-xl object-cover"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-gray-900 text-base leading-tight">{item.name}</h3>
          <span className="flex-shrink-0 text-lg font-extrabold text-primary-600">
            ${item.price.toFixed(2)}
          </span>
        </div>
        {item.description && (
          <p className="text-sm text-gray-500 mt-1 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </div>
  )
}

export default PublicMenu
