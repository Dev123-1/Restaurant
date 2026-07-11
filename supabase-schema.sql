-- Create tables
create table if not exists site_content (
  id uuid primary key default gen_random_uuid(),
  page text not null,
  section_key text not null,
  content text,
  image_url text,
  updated_at timestamp with time zone default now(),
  unique (page, section_key)
);

create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null,
  category text not null,
  image_url text,
  is_available boolean default true,
  created_at timestamp with time zone default now()
);

create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text,
  created_at timestamp with time zone default now()
);

create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table site_content enable row level security;
alter table menu_items enable row level security;
alter table gallery_images enable row level security;
alter table inquiries enable row level security;

-- Public read policies
create policy if not exists "Public can read site content"
  on site_content for select
  using (true);

create policy if not exists "Public can read menu"
  on menu_items for select
  using (true);

create policy if not exists "Public can read gallery"
  on gallery_images for select
  using (true);

-- Public insert policy for inquiries
create policy if not exists "Anyone can submit inquiry"
  on inquiries for insert
  with check (true);

-- Authenticated admin policies
create policy if not exists "Admin can manage site content"
  on site_content for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy if not exists "Admin can manage menu"
  on menu_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy if not exists "Admin can manage gallery"
  on gallery_images for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy if not exists "Admin can manage inquiries"
  on inquiries for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage bucket note:
-- Create a public bucket named restaurant-images in Supabase Storage.
