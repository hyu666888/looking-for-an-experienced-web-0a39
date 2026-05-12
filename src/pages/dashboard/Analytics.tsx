import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { BarChart3, TrendingUp, Eye } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import type { Restaurant, Category, MenuItem } from '../../types'

interface OutletContext {
  restaurant: Restaurant | null
}

interface ViewCount {
  id: string
  name: string
  count: number
  type: 'item' | 'category'
}

const Analytics: React.FC = () => {
  const { restaurant } = useOutletContext<OutletContext>()
  const [loading, setLoading] = useState(true)
  const [totalViews, setTotalViews] = useState(0)
  const [itemViews, setItemViews] = useState<ViewCount[]>([])
  const [categoryViews, setCategoryViews] = useState<ViewCount[]>([])

  useEffect(() => {
    if (restaurant) {
      fetchAnalytics()
    }
  }, [restaurant])

  const fetchAnalytics = async () => {
    if (!restaurant) return
    setLoading(true)

    try {
      // Total views
      const { count } = await supabase
        .from('page_views')
        .select('id', { count: 'exact', head: true })
        .eq('restaurant_id', restaurant.id)

      setTotalViews(count ?? 0)

      // Get all page views with item and category ids
      const { data: views } = await supabase
        .from('page_views')
        .select('menu_item_id, category_id')
        .eq('restaurant_id', restaurant.id)

      if (!views) {
        setLoading(false)
        return
      }

      // Count views per item
      const itemCounts: Record<string, number> = {}
      const categoryCounts: Record<string, number> = {}

      for (const view of views) {
        if (view.menu_item_id) {
          itemCounts[view.menu_item_id] = (itemCounts[view.menu_item_id] ?? 0) + 1
        }
        if (view.category_id) {
          categoryCounts[view.category_id] = (categoryCounts[view.category_id] ?? 0) + 1
        }
      }

      // Fetch item names
      const itemIds = Object.keys(itemCounts)
      if (itemIds.length > 0) {
        const { data: menuItems } = await supabase
          .from('menu_items')
          .select('id, name')
          .in('id', itemIds)

        if (menuItems) {
          const mapped = (menuItems as Pick<MenuItem, 'id' | 'name'>[])
            .map(item => ({
              id: item.id,
              name: item.name,
              count: itemCounts[item.id] ?? 0,
              type: 'item' as const,
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10)
          setItemViews(mapped)
        }
      }

      // Fetch category names
      const catIds = Object.keys(categoryCounts)
      if (catIds.length > 0) {
        const { data: cats } = await supabase
          .from('categories')
          .select('id, name')
          .in('id', catIds)

        if (cats) {
          const mapped = (cats as Pick<Category, 'id' | 'name'>[])
            .map(cat => ({
              id: cat.id,
              name: cat.name,
              count: categoryCounts[cat.id] ?? 0,
              type: 'category' as const,
            }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 10)
          setCategoryViews(mapped)
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const maxItemCount = itemViews[0]?.count ?? 1
  const maxCategoryCount = categoryViews[0]?.count ?? 1

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500 mt-1">See how customers interact with your menu</p>
      </div>

      {/* Total views card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card sm:col-span-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <Eye className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Menu Views</p>
              <p className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="card sm:col-span-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Items Tracked</p>
              <p className="text-2xl font-bold text-gray-900">{itemViews.length}</p>
            </div>
          </div>
        </div>
        <div className="card sm:col-span-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Categories Tracked</p>
              <p className="text-2xl font-bold text-gray-900">{categoryViews.length}</p>
            </div>
          </div>
        </div>
      </div>

      {totalViews === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-primary-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No data yet</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Share your menu QR code with customers and views will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Most viewed items */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              Most Viewed Items
            </h2>
            {itemViews.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No item views recorded yet</p>
            ) : (
              <div className="space-y-3">
                {itemViews.map((item, index) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-400 w-5 text-right">{index + 1}</span>
                        <span className="text-sm font-medium text-gray-900 truncate max-w-[180px]">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold text-primary-600">{item.count}</span>
                    </div>
                    <div className="ml-7 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-500"
                        style={{ width: `${(item.count / maxItemCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Most viewed categories */}
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-500" />
              Most Viewed Categories
            </h2>
            {categoryViews.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No category views recorded yet</p>
            ) : (
              <div className="space-y-3">
                {categoryViews.map((cat, index) => (
                  <div key={cat.id}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-400 w-5 text-right">{index + 1}</span>
                        <span className="text-sm font-medium text-gray-900 truncate max-w-[180px]">{cat.name}</span>
                      </div>
                      <span className="text-sm font-bold text-blue-600">{cat.count}</span>
                    </div>
                    <div className="ml-7 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${(cat.count / maxCategoryCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Analytics
