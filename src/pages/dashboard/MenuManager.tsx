import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
  Plus, Pencil, Trash2, ChevronDown, ChevronUp,
  ToggleLeft, ToggleRight, X, Check, Tag
} from 'lucide-react'
import { supabase } from '../../lib/supabase'
import type { Restaurant, Category, MenuItem } from '../../types'

interface OutletContext {
  restaurant: Restaurant | null
}

interface ItemFormData {
  name: string
  description: string
  price: string
  photo_url: string
  category_id: string
  available: boolean
}

const defaultItemForm: ItemFormData = {
  name: '',
  description: '',
  price: '',
  photo_url: '',
  category_id: '',
  available: true,
}

const MenuManager: React.FC = () => {
  const { restaurant } = useOutletContext<OutletContext>()
  const [categories, setCategories] = useState<Category[]>([])
  const [items, setItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set())

  // Category form
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [categoryLoading, setCategoryLoading] = useState(false)

  // Item form
  const [showItemForm, setShowItemForm] = useState(false)
  const [itemForm, setItemForm] = useState<ItemFormData>(defaultItemForm)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [itemLoading, setItemLoading] = useState(false)

  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (restaurant) {
      fetchData()
    }
  }, [restaurant])

  const fetchData = async () => {
    if (!restaurant) return
    setLoading(true)
    const [catRes, itemRes] = await Promise.all([
      supabase.from('categories').select('*').eq('restaurant_id', restaurant.id).order('position'),
      supabase.from('menu_items').select('*').eq('restaurant_id', restaurant.id).order('position'),
    ])
    if (catRes.data) setCategories(catRes.data as Category[])
    if (itemRes.data) setItems(itemRes.data as MenuItem[])

    // Expand all categories by default
    if (catRes.data) {
      setExpandedCategories(new Set(catRes.data.map((c: Category) => c.id)))
    }
    setLoading(false)
  }

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Category CRUD
  const saveCategory = async () => {
    if (!restaurant || !categoryName.trim()) return
    setCategoryLoading(true)
    setError(null)

    try {
      if (editingCategory) {
        const { error } = await supabase
          .from('categories')
          .update({ name: categoryName.trim() })
          .eq('id', editingCategory.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('categories').insert({
          restaurant_id: restaurant.id,
          name: categoryName.trim(),
          position: categories.length,
        })
        if (error) throw error
      }
      setCategoryName('')
      setShowCategoryForm(false)
      setEditingCategory(null)
      await fetchData()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error saving category')
    } finally {
      setCategoryLoading(false)
    }
  }

  const deleteCategory = async (id: string) => {
    if (!confirm('Delete this category? Items in it will become uncategorized.')) return
    await supabase.from('categories').delete().eq('id', id)
    await fetchData()
  }

  const startEditCategory = (cat: Category) => {
    setEditingCategory(cat)
    setCategoryName(cat.name)
    setShowCategoryForm(true)
  }

  // Item CRUD
  const saveItem = async () => {
    if (!restaurant || !itemForm.name.trim() || !itemForm.price) return
    setItemLoading(true)
    setError(null)

    try {
      const payload = {
        restaurant_id: restaurant.id,
        name: itemForm.name.trim(),
        description: itemForm.description.trim() || null,
        price: parseFloat(itemForm.price),
        photo_url: itemForm.photo_url.trim() || null,
        category_id: itemForm.category_id || null,
        available: itemForm.available,
      }

      if (editingItem) {
        const { error } = await supabase.from('menu_items').update(payload).eq('id', editingItem.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from('menu_items').insert({
          ...payload,
          position: items.length,
        })
        if (error) throw error
      }

      setShowItemForm(false)
      setItemForm(defaultItemForm)
      setEditingItem(null)
      await fetchData()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error saving item')
    } finally {
      setItemLoading(false)
    }
  }

  const deleteItem = async (id: string) => {
    if (!confirm('Delete this menu item?')) return
    await supabase.from('menu_items').delete().eq('id', id)
    await fetchData()
  }

  const toggleAvailability = async (item: MenuItem) => {
    await supabase.from('menu_items').update({ available: !item.available }).eq('id', item.id)
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, available: !i.available } : i))
  }

  const startEditItem = (item: MenuItem) => {
    setEditingItem(item)
    setItemForm({
      name: item.name,
      description: item.description ?? '',
      price: item.price.toString(),
      photo_url: item.photo_url ?? '',
      category_id: item.category_id ?? '',
      available: item.available,
    })
    setShowItemForm(true)
  }

  const itemsWithoutCategory = items.filter(i => !i.category_id)

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Manager</h1>
          <p className="text-gray-500 mt-1">Manage your categories and menu items</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setShowCategoryForm(true); setEditingCategory(null); setCategoryName('') }}
            className="btn-secondary text-sm"
          >
            <Tag className="w-4 h-4" />
            <span className="hidden sm:inline">Add Category</span>
          </button>
          <button
            onClick={() => { setShowItemForm(true); setEditingItem(null); setItemForm(defaultItemForm) }}
            className="btn-primary text-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Item</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Category Form Modal */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingCategory ? 'Edit Category' : 'New Category'}
              </h2>
              <button onClick={() => { setShowCategoryForm(false); setCategoryName(''); setEditingCategory(null) }}>
                <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category name</label>
                <input
                  type="text"
                  value={categoryName}
                  onChange={e => setCategoryName(e.target.value)}
                  className="input-field"
                  placeholder="e.g. Starters, Main Course, Desserts"
                  onKeyDown={e => e.key === 'Enter' && saveCategory()}
                  autoFocus
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => { setShowCategoryForm(false); setCategoryName(''); setEditingCategory(null) }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button onClick={saveCategory} disabled={categoryLoading || !categoryName.trim()} className="btn-primary">
                  {categoryLoading ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Item Form Modal */}
      {showItemForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 my-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editingItem ? 'Edit Menu Item' : 'New Menu Item'}
              </h2>
              <button onClick={() => { setShowItemForm(false); setEditingItem(null); setItemForm(defaultItemForm) }}>
                <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Item name *</label>
                  <input
                    type="text"
                    value={itemForm.name}
                    onChange={e => setItemForm(f => ({ ...f, name: e.target.value }))}
                    className="input-field"
                    placeholder="e.g. Margherita Pizza"
                    autoFocus
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={itemForm.description}
                    onChange={e => setItemForm(f => ({ ...f, description: e.target.value }))}
                    className="input-field resize-none"
                    rows={2}
                    placeholder="Delicious description..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-500">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={itemForm.price}
                      onChange={e => setItemForm(f => ({ ...f, price: e.target.value }))}
                      className="input-field pl-7"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={itemForm.category_id}
                    onChange={e => setItemForm(f => ({ ...f, category_id: e.target.value }))}
                    className="input-field"
                  >
                    <option value="">No category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                  <input
                    type="url"
                    value={itemForm.photo_url}
                    onChange={e => setItemForm(f => ({ ...f, photo_url: e.target.value }))}
                    className="input-field"
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setItemForm(f => ({ ...f, available: !f.available }))}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700"
                  >
                    {itemForm.available ? (
                      <ToggleRight className="w-6 h-6 text-primary-500" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-gray-400" />
                    )}
                    {itemForm.available ? 'Available' : 'Unavailable'}
                  </button>
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={() => { setShowItemForm(false); setEditingItem(null); setItemForm(defaultItemForm) }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={saveItem}
                  disabled={itemLoading || !itemForm.name.trim() || !itemForm.price}
                  className="btn-primary"
                >
                  {itemLoading ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  Save Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu content */}
      {categories.length === 0 && items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-primary-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Your menu is empty</h3>
          <p className="text-gray-500 mb-6">Start by adding a category, then add menu items to it.</p>
          <button
            onClick={() => { setShowCategoryForm(true); setEditingCategory(null); setCategoryName('') }}
            className="btn-primary"
          >
            <Tag className="w-4 h-4" />
            Add your first category
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Categories */}
          {categories.map(cat => {
            const catItems = items.filter(i => i.category_id === cat.id)
            const expanded = expandedCategories.has(cat.id)
            return (
              <div key={cat.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                  <button
                    onClick={() => toggleCategory(cat.id)}
                    className="flex items-center gap-2 font-semibold text-gray-900 flex-1 text-left"
                  >
                    <Tag className="w-4 h-4 text-primary-500" />
                    {cat.name}
                    <span className="text-xs font-normal text-gray-400 ml-1">({catItems.length})</span>
                    {expanded ? <ChevronUp className="w-4 h-4 text-gray-400 ml-auto" /> : <ChevronDown className="w-4 h-4 text-gray-400 ml-auto" />}
                  </button>
                  <div className="flex items-center gap-1 ml-2">
                    <button onClick={() => startEditCategory(cat)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteCategory(cat.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {expanded && (
                  <div className="divide-y divide-gray-100">
                    {catItems.length === 0 ? (
                      <div className="px-4 py-6 text-center text-sm text-gray-400">
                        No items in this category yet.{' '}
                        <button
                          onClick={() => {
                            setItemForm({ ...defaultItemForm, category_id: cat.id })
                            setEditingItem(null)
                            setShowItemForm(true)
                          }}
                          className="text-primary-600 hover:underline"
                        >
                          Add one
                        </button>
                      </div>
                    ) : (
                      catItems.map(item => (
                        <ItemRow
                          key={item.id}
                          item={item}
                          onEdit={() => startEditItem(item)}
                          onDelete={() => deleteItem(item.id)}
                          onToggle={() => toggleAvailability(item)}
                        />
                      ))
                    )}
                  </div>
                )}
              </div>
            )
          })}

          {/* Uncategorized items */}
          {itemsWithoutCategory.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <span className="font-semibold text-gray-600 text-sm">Uncategorized ({itemsWithoutCategory.length})</span>
              </div>
              <div className="divide-y divide-gray-100">
                {itemsWithoutCategory.map(item => (
                  <ItemRow
                    key={item.id}
                    item={item}
                    onEdit={() => startEditItem(item)}
                    onDelete={() => deleteItem(item.id)}
                    onToggle={() => toggleAvailability(item)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

interface ItemRowProps {
  item: MenuItem
  onEdit: () => void
  onDelete: () => void
  onToggle: () => void
}

const ItemRow: React.FC<ItemRowProps> = ({ item, onEdit, onDelete, onToggle }) => {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${!item.available ? 'opacity-60 bg-gray-50' : ''}`}>
      {item.photo_url && (
        <img
          src={item.photo_url}
          alt={item.name}
          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-gray-900 truncate">{item.name}</p>
          {!item.available && (
            <span className="text-xs bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded-full">Unavailable</span>
          )}
        </div>
        {item.description && (
          <p className="text-xs text-gray-400 truncate">{item.description}</p>
        )}
        <p className="text-sm font-semibold text-primary-600 mt-0.5">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={onToggle}
          className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg"
          title={item.available ? 'Mark unavailable' : 'Mark available'}
        >
          {item.available ? (
            <ToggleRight className="w-5 h-5 text-primary-500" />
          ) : (
            <ToggleLeft className="w-5 h-5" />
          )}
        </button>
        <button onClick={onEdit} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
          <Pencil className="w-4 h-4" />
        </button>
        <button onClick={onDelete} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default MenuManager
