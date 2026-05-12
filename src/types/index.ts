export interface Restaurant {
  id: string
  user_id: string
  name: string
  slug: string
  description: string | null
  logo_url: string | null
  subscription_status: 'trial' | 'active' | 'cancelled'
  created_at: string
}

export interface Category {
  id: string
  restaurant_id: string
  name: string
  position: number
  created_at: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  category_id: string | null
  name: string
  description: string | null
  price: number
  photo_url: string | null
  available: boolean
  position: number
  created_at: string
}

export interface PageView {
  id: string
  restaurant_id: string
  menu_item_id: string | null
  category_id: string | null
  viewed_at: string
}

export interface MenuItemWithCategory extends MenuItem {
  category?: Category | null
}
