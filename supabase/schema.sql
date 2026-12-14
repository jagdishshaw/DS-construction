-- ============================================================
-- D.S. Construction - Supabase PostgreSQL Schema & RLS Policies
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. User Profiles (extends Supabase auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  email text not null,
  phone text,
  role text not null default 'client' check (role in ('admin', 'project_manager', 'client')),
  created_at timestamptz not null default now()
);

-- Create a client profile as soon as Auth creates a user. This also works
-- when email confirmation is enabled and the new user has no active session.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    nullif(new.raw_user_meta_data ->> 'phone', ''),
    'client'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Projects
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text not null check (category in ('Civil Work', 'Mechanical Work', 'Decoration Work')),
  client_id uuid references public.profiles(id) on delete set null,
  manager_id uuid references public.profiles(id) on delete set null,
  status text not null default 'Initial Discussion' check (
    status in (
      'Initial Discussion',
      'Planning',
      'Material Procurement',
      'Work in Progress',
      'Quality Inspection',
      'Completed'
    )
  ),
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  start_date date,
  expected_completion_date date,
  location text,
  description text,
  created_at timestamptz not null default now()
);

-- 3. Project Updates
create table if not exists public.project_updates (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  author_id uuid references public.profiles(id) on delete set null,
  title text not null,
  notes text not null,
  photo_url text,
  created_at timestamptz not null default now()
);

-- 4. Project Documents (quotations, invoices, drawings)
create table if not exists public.project_documents (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  title text not null,
  doc_type text not null check (doc_type in ('Quotation', 'Invoice', 'Drawing', 'Report', 'Other')),
  file_path text not null,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 5. Project Messages (client <-> project manager communication)
create table if not exists public.project_messages (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  sender_id uuid references public.profiles(id) on delete set null not null,
  message text not null,
  is_announcement boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Website Enquiries / Leads
create table if not exists public.enquiries (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  phone text not null,
  email text,
  service text not null,
  location text,
  area_sqft numeric,
  estimated_budget text,
  details text,
  status text not null default 'New' check (
    status in ('New', 'Contacted', 'Quotation Sent', 'In Discussion', 'Converted', 'Closed')
  ),
  created_at timestamptz not null default now()
);

-- 7. Blog Posts (for Admin CMS)
create table if not exists public.blog_posts (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  excerpt text not null,
  category text not null,
  content text not null,
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_updates enable row level security;
alter table public.project_documents enable row level security;
alter table public.project_messages enable row level security;
alter table public.enquiries enable row level security;
alter table public.blog_posts enable row level security;

-- Helper function to check user role
create or replace function public.get_user_role(user_id uuid)
returns text
language sql
security definer
stable
as $$
  select role from public.profiles where id = user_id;
$$;

-- Profiles policies
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id or public.get_user_role(auth.uid()) = 'admin');

create policy "Users can register own client profile" on public.profiles
  for insert with check (auth.uid() = id and role = 'client');

create policy "Admins can manage profiles" on public.profiles
  for all using (public.get_user_role(auth.uid()) = 'admin');

-- Projects policies
create policy "Clients view own projects, PMs view assigned, Admins view all" on public.projects
  for select using (
    client_id = auth.uid()
    or manager_id = auth.uid()
    or public.get_user_role(auth.uid()) = 'admin'
  );

create policy "Admins and PMs can update projects" on public.projects
  for update using (
    manager_id = auth.uid()
    or public.get_user_role(auth.uid()) = 'admin'
  );

create policy "Admins can insert/delete projects" on public.projects
  for all using (public.get_user_role(auth.uid()) = 'admin');

-- Project updates policies
create policy "Authorized users view project updates" on public.project_updates
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id
      and (p.client_id = auth.uid() or p.manager_id = auth.uid() or public.get_user_role(auth.uid()) = 'admin')
    )
  );

create policy "Admins and PMs post project updates" on public.project_updates
  for insert with check (
    exists (
      select 1 from public.projects p
      where p.id = project_id
      and (p.manager_id = auth.uid() or public.get_user_role(auth.uid()) = 'admin')
    )
  );

-- Project documents policies
create policy "Authorized users view project documents" on public.project_documents
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id
      and (p.client_id = auth.uid() or p.manager_id = auth.uid() or public.get_user_role(auth.uid()) = 'admin')
    )
  );

create policy "Admins and PMs manage documents" on public.project_documents
  for all using (
    public.get_user_role(auth.uid()) in ('admin', 'project_manager')
  );

-- Project messages policies
create policy "Authorized users read and send messages" on public.project_messages
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id
      and (p.client_id = auth.uid() or p.manager_id = auth.uid() or public.get_user_role(auth.uid()) = 'admin')
    )
  );

create policy "Authorized users insert messages" on public.project_messages
  for insert with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.projects p
      where p.id = project_id
      and (p.client_id = auth.uid() or p.manager_id = auth.uid() or public.get_user_role(auth.uid()) = 'admin')
    )
  );

-- Enquiries policies
create policy "Anyone can submit an enquiry" on public.enquiries
  for insert with check (true);

create policy "Only admins can view and manage enquiries" on public.enquiries
  for all using (public.get_user_role(auth.uid()) = 'admin');

-- Blog posts policies
create policy "Public can read published blog posts" on public.blog_posts
  for select using (published = true or public.get_user_role(auth.uid()) = 'admin');

create policy "Admins manage blog posts" on public.blog_posts
  for all using (public.get_user_role(auth.uid()) = 'admin');

-- 8. Customer Testimonials (managed by Admin)
create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  customer_name text not null,
  rating integer not null default 5 check (rating >= 1 and rating <= 5),
  review_text text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.testimonials enable row level security;

create policy "Public can read published testimonials" on public.testimonials
  for select using (published = true or public.get_user_role(auth.uid()) = 'admin');

create policy "Admins manage testimonials" on public.testimonials
  for all using (public.get_user_role(auth.uid()) = 'admin');
