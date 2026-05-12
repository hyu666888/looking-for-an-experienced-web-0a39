/**
 * localStorage data layer — replaces Supabase for zero-setup local demo.
 *
 * Keys:
 *   menumaster:restaurant  — JSON object  (Restaurant)
 *   menumaster:categories  — JSON array   (Category[])
 *   menumaster:items       — JSON array   (MenuItem[])
 *   menumaster:views       — JSON array   (PageView[])
 */

import type { Restaurant, Category, MenuItem, PageView } from '../types'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

const RESTAURANT_KEY = 'menumaster:restaurant'
const CATEGORIES_KEY = 'menumaster:categories'
const ITEMS_KEY = 'menumaster:items'
const VIEWS_KEY = 'menumaster:views'

// ---------------------------------------------------------------------------
// Restaurant
// ---------------------------------------------------------------------------

export function getRestaurant(): Restaurant | null {
  return read<Restaurant | null>(RESTAURANT_KEY, null)
}

export function saveRestaurant(r: Partial<Restaurant>): Restaurant {
  const existing = getRestaurant()
  const now = new Date().toISOString()
  const updated: Restaurant = {
    id: existing?.id ?? crypto.randomUUID(),
    user_id: existing?.user_id ?? 'local',
    name: r.name ?? existing?.name ?? '',
    slug: r.slug ?? existing?.slug ?? '',
    description: r.description !== undefined ? r.description : (existing?.description ?? null),
    logo_url: r.logo_url !== undefined ? r.logo_url : (existing?.logo_url ?? null),
    subscription_status: r.subscription_status ?? existing?.subscription_status ?? 'trial',
    created_at: existing?.created_at ?? now,
  }
  write(RESTAURANT_KEY, updated)
  return updated
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export function getCategories(): Category[] {
  return read<Category[]>(CATEGORIES_KEY, [])
}

export function saveCategory(c: Partial<Category>): Category {
  const categories = getCategories()
  const now = new Date().toISOString()

  if (c.id) {
    // Update existing
    const idx = categories.findIndex(cat => cat.id === c.id)
    if (idx !== -1) {
      const updated: Category = { ...categories[idx], ...c } as Category
      categories[idx] = updated
      write(CATEGORIES_KEY, categories)
      return updated
    }
  }

  // Insert new
  const restaurant = getRestaurant()
  const newCat: Category = {
    id: c.id ?? crypto.randomUUID(),
    restaurant_id: c.restaurant_id ?? restaurant?.id ?? 'local',
    name: c.name ?? '',
    position: c.position ?? categories.length,
    created_at: c.created_at ?? now,
  }
  categories.push(newCat)
  write(CATEGORIES_KEY, categories)
  return newCat
}

export function deleteCategory(id: string): void {
  const categories = getCategories().filter(c => c.id !== id)
  write(CATEGORIES_KEY, categories)
}

// ---------------------------------------------------------------------------
// Menu Items
// ---------------------------------------------------------------------------

export function getItems(): MenuItem[] {
  return read<MenuItem[]>(ITEMS_KEY, [])
}

export function saveItem(item: Partial<MenuItem>): MenuItem {
  const items = getItems()
  const now = new Date().toISOString()

  if (item.id) {
    // Update existing
    const idx = items.findIndex(i => i.id === item.id)
    if (idx !== -1) {
      const updated: MenuItem = { ...items[idx], ...item } as MenuItem
      items[idx] = updated
      write(ITEMS_KEY, items)
      return updated
    }
  }

  // Insert new
  const restaurant = getRestaurant()
  const newItem: MenuItem = {
    id: item.id ?? crypto.randomUUID(),
    restaurant_id: item.restaurant_id ?? restaurant?.id ?? 'local',
    category_id: item.category_id ?? null,
    name: item.name ?? '',
    description: item.description ?? null,
    price: item.price ?? 0,
    photo_url: item.photo_url ?? null,
    available: item.available ?? true,
    position: item.position ?? items.length,
    created_at: item.created_at ?? now,
  }
  items.push(newItem)
  write(ITEMS_KEY, items)
  return newItem
}

export function deleteItem(id: string): void {
  const items = getItems().filter(i => i.id !== id)
  write(ITEMS_KEY, items)
}

// ---------------------------------------------------------------------------
// Analytics / Views
// ---------------------------------------------------------------------------

export function recordView(data: { menu_item_id?: string | null; category_id?: string | null }): void {
  const views = getViews()
  const restaurant = getRestaurant()
  const newView: PageView = {
    id: crypto.randomUUID(),
    restaurant_id: restaurant?.id ?? 'local',
    menu_item_id: data.menu_item_id ?? null,
    category_id: data.category_id ?? null,
    viewed_at: new Date().toISOString(),
  }
  views.push(newView)
  write(VIEWS_KEY, views)
}

export function getViews(): PageView[] {
  return read<PageView[]>(VIEWS_KEY, [])
}
