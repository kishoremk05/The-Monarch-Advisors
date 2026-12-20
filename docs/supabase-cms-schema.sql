-- The Monarch Advisors — Full CMS Schema & RLS Policies
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/uwwevosdbjtihikymgyl/sql)

create extension if not exists "pgcrypto";

-- 1. Global Site Settings (brand, logos, offices, SEO, nav/footer)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Editable Page Sections across all routes
create table if not exists public.page_sections (
  id uuid primary key default gen_random_uuid(),
  route text not null,
  section_key text not null,
  title text not null default '',
  content jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (route, section_key)
);

-- 3. Research Library & Statutory Briefs
create table if not exists public.research_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null default 'Technical Compliance',
  region text not null default 'GLOBAL',
  summary text not null default '',
  body text not null default '',
  cover_url text,
  read_time text not null default '5 min read',
  published_at date not null default current_date,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Cloudinary Media Library Registry
create table if not exists public.media_library (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  cloudinary_url text not null,
  public_id text not null,
  created_at timestamptz not null default now()
);

-- 5. Consultation Inquiries & Regulatory Drift Reports
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_type text not null default 'ADVISORY STRATEGY',
  name text not null,
  email text not null,
  company text default '',
  phone text default '',
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- 6. Executive Briefing Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security
alter table public.site_settings enable row level security;
alter table public.page_sections enable row level security;
alter table public.research_posts enable row level security;
alter table public.media_library enable row level security;
alter table public.inquiries enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public Read Policies
drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings for select using (true);

drop policy if exists "Public can read visible page_sections" on public.page_sections;
create policy "Public can read visible page_sections"
  on public.page_sections for select using (is_visible = true or auth.role() = 'authenticated');

drop policy if exists "Public can read published research_posts" on public.research_posts;
create policy "Public can read published research_posts"
  on public.research_posts for select using (is_published = true or auth.role() = 'authenticated');

drop policy if exists "Public can read media_library" on public.media_library;
create policy "Public can read media_library"
  on public.media_library for select using (true);

-- Public Form Submission Policies
drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries"
  on public.inquiries for insert with check (true);

drop policy if exists "Public can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Public can subscribe to newsletter"
  on public.newsletter_subscribers for insert with check (true);

-- Authenticated Admin Full Access Policies
drop policy if exists "Admin full access site_settings" on public.site_settings;
create policy "Admin full access site_settings"
  on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin full access page_sections" on public.page_sections;
create policy "Admin full access page_sections"
  on public.page_sections for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin full access research_posts" on public.research_posts;
create policy "Admin full access research_posts"
  on public.research_posts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin full access media_library" on public.media_library;
create policy "Admin full access media_library"
  on public.media_library for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin full access inquiries" on public.inquiries;
create policy "Admin full access inquiries"
  on public.inquiries for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

drop policy if exists "Admin full access newsletter_subscribers" on public.newsletter_subscribers;
create policy "Admin full access newsletter_subscribers"
  on public.newsletter_subscribers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Explicit Schema & Table Grants (required by PostgREST alongside RLS)
grant usage on schema public to anon, authenticated;
grant select on public.site_settings, public.page_sections, public.research_posts, public.media_library to anon;
grant insert on public.inquiries, public.newsletter_subscribers to anon;
grant all on public.site_settings, public.page_sections, public.research_posts, public.media_library, public.inquiries, public.newsletter_subscribers to authenticated;
