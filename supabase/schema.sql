-- MenuMaster Database Schema
-- NOTE: The app currently uses localStorage (src/lib/db.ts) instead of Supabase.
-- This file is kept for future backend migration. To migrate to a real database,
-- paste this schema into the Supabase SQL Editor and update src/lib/db.ts accordingly.
-- Paste this into the Supabase SQL Editor to set up your database

create table restaurants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  name text not null,
  slug text unique not null,
  description text,
  logo_url text,
  subscription_status text default 'trial',
  created_at timestamptz default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid references restaurants on delete cascade,
  name text not null,
  position int default 0,
  created_at timestamptz default now()
);

create table menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid references restaurants on delete cascade,
  category_id uuid references categories on delete set null,
  name text not null,
  description text,
  price decimal(10,2) not null,
  photo_url text,
  available boolean default true,
  position int default 0,
  created_at timestamptz default now()
);

create table page_views (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid references restaurants on delete cascade,
  menu_item_id uuid references menu_items on delete set null,
  category_id uuid references categories on delete set null,
  viewed_at timestamptz default now()
);

-- Row Level Security
alter table restaurants enable row level security;
alter table categories enable row level security;
alter table menu_items enable row level security;
alter table page_views enable row level security;

create policy "owners manage own restaurant" on restaurants for all using (auth.uid() = user_id);
create policy "owners manage categories" on categories for all using (
  restaurant_id in (select id from restaurants where user_id = auth.uid())
);
create policy "owners manage items" on menu_items for all using (
  restaurant_id in (select id from restaurants where user_id = auth.uid())
);
create policy "public read categories" on categories for select using (true);
create policy "public read items" on menu_items for select using (true);
create policy "public read restaurants" on restaurants for select using (true);
create policy "anyone insert page_views" on page_views for insert with check (true);
create policy "owners read page_views" on page_views for select using (
  restaurant_id in (select id from restaurants where user_id = auth.uid())
);
