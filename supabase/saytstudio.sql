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

-- SMS bilan kirish: sayt egasining telefon raqamiga bog'lanadi, boshqa qurilmada ham ochiladi.
alter table public.ss_sites add column if not exists owner_phone text check (owner_phone is null or owner_phone ~ '^\+998[0-9]{9}$');
alter table public.ss_sites add column if not exists edit_token_enc text;
create index if not exists ss_sites_owner on public.ss_sites (owner_phone, updated_at desc) where owner_phone is not null;

create table if not exists public.ss_owners (
  phone text primary key check (phone ~ '^\+998[0-9]{9}$'),
  created_at timestamptz not null default now(),
  last_login timestamptz not null default now()
);

create table if not exists public.ss_login_codes (
  id uuid primary key default gen_random_uuid(),
  phone text not null check (phone ~ '^\+998[0-9]{9}$'),
  code_hash text not null,
  tries smallint not null default 0,
  used boolean not null default false,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists ss_login_codes_phone on public.ss_login_codes (phone, created_at desc);

alter table public.ss_owners enable row level security;
alter table public.ss_login_codes enable row level security;
revoke all on public.ss_owners, public.ss_login_codes from anon, authenticated;
grant select, insert, update on public.ss_owners, public.ss_login_codes to service_role;

-- Sayt Studio jamoasiga murojaatlar ("Yordam" sahifasi va egasining paneli).
create table if not exists public.ss_tickets (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 101) unique,
  name text not null check (length(name) between 1 and 120),
  phone text not null check (phone ~ '^\+998[0-9]{9}$'),
  subject text not null default '' check (length(subject) <= 120),
  text text not null check (length(text) between 1 and 1000),
  slug text not null default '' check (length(slug) <= 60),
  state text not null default 'yangi' check (state in ('yangi', 'korilmoqda', 'javob', 'yopilgan')),
  answer text not null default '' check (length(answer) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists ss_tickets_time on public.ss_tickets (created_at desc);
alter table public.ss_tickets enable row level security;
revoke all on public.ss_tickets from anon, authenticated;
grant select, insert, update on public.ss_tickets to service_role;

-- Google bilan kirish: sayt egasining Google hisobiga bog'lanadi, istalgan qurilmada ochiladi.
create table if not exists public.ss_accounts (
  sub text primary key check (sub ~ '^[0-9]{5,40}$'),
  email text not null check (length(email) between 3 and 320),
  name text not null default '' check (length(name) <= 120),
  created_at timestamptz not null default now(),
  last_login timestamptz not null default now()
);
alter table public.ss_sites add column if not exists owner_google text references public.ss_accounts (sub) on delete set null;
create index if not exists ss_sites_google on public.ss_sites (owner_google, updated_at desc) where owner_google is not null;
create index if not exists ss_sites_edit on public.ss_sites (edit_hash);
alter table public.ss_accounts enable row level security;
revoke all on public.ss_accounts from anon, authenticated;
grant select, insert, update on public.ss_accounts to service_role;
