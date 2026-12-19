-- Sayt Studio: saytlar va buyurtmalar.
-- Supabase -> SQL Editor -> New query -> hammasini qo'ying -> Run. Qayta ishga tushirsa ham xavfsiz.
-- Jadvallarga faqat sayt serveri (secret key) kiradi. Brauzer to'g'ridan-to'g'ri o'qiy olmaydi.

create table if not exists public.ss_sites (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9](-?[a-z0-9])*$' and length(slug) between 3 and 60),
  name text not null check (length(name) between 1 and 120),
  edit_hash text not null,
  data jsonb not null,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ss_orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  site_id uuid not null references public.ss_sites (id) on delete restrict,
  customer text not null check (length(customer) between 1 and 120),
  phone text not null check (phone ~ '^\+998[0-9]{9}$'),
  address text not null default '' check (length(address) <= 300),
  note text not null default '' check (length(note) <= 500),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 50),
  total bigint not null check (total >= 0),
  payment text not null default 'naqd' check (payment in ('naqd', 'click', 'payme', 'uzum', 'karta')),
  status text not null default 'yangi' check (status in ('yangi', 'jarayonda', 'tayyor', 'yolda', 'yakunlangan', 'bekor')),
  created_at timestamptz not null default now()
);

-- Eski bazani yangilash: oshxona uchun "tayyor" holati.
alter table public.ss_orders drop constraint if exists ss_orders_status_check;
alter table public.ss_orders add constraint ss_orders_status_check check (status in ('yangi', 'jarayonda', 'tayyor', 'yolda', 'yakunlangan', 'bekor'));

alter table public.ss_orders drop constraint if exists ss_orders_payment_check;
alter table public.ss_orders add constraint ss_orders_payment_check check (payment in ('naqd', 'click', 'payme', 'uzum', 'karta'));

create index if not exists ss_orders_site_time on public.ss_orders (site_id, created_at desc);

alter table public.ss_sites enable row level security;
alter table public.ss_orders enable row level security;
revoke all on public.ss_sites, public.ss_orders from anon, authenticated;
grant select, insert, update on public.ss_sites, public.ss_orders to service_role;
