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

-- Foydalanuvchilar: ro'yxatdan o'tgan yoki sayt ochishni boshlagan har bir egasi. key_hash: uning brauzeridagi maxfiy kalitning izi.
-- Telefon SMS bilan tekshirilmagan, shuning uchun u bilan hech narsa ochilmaydi: faqat bog'lanish uchun.
create table if not exists public.ss_people (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1) unique,
  key_hash text not null unique,
  name text not null default '' check (length(name) <= 120),
  phone text check (phone is null or phone ~ '^\+998[0-9]{9}$'),
  google_sub text references public.ss_accounts (sub) on delete set null,
  niche text not null default '' check (length(niche) <= 40),
  business text not null default '' check (length(business) <= 120),
  step text not null default '' check (length(step) <= 40),
  draft jsonb,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create index if not exists ss_people_time on public.ss_people (created_at desc);
create index if not exists ss_people_google on public.ss_people (google_sub, last_seen desc) where google_sub is not null;

alter table public.ss_sites add column if not exists person_id uuid references public.ss_people (id) on delete set null;
create index if not exists ss_sites_person on public.ss_sites (person_id) where person_id is not null;

-- Amallar tarixi: kim, qaysi saytda, nima qildi.
create table if not exists public.ss_events (
  id bigint generated always as identity primary key,
  person_id uuid references public.ss_people (id) on delete cascade,
  site_id uuid references public.ss_sites (id) on delete cascade,
  kind text not null check (length(kind) between 1 and 40),
  text text not null default '' check (length(text) <= 200),
  created_at timestamptz not null default now()
);
create index if not exists ss_events_time on public.ss_events (created_at desc);
create index if not exists ss_events_person on public.ss_events (person_id, created_at desc);
create index if not exists ss_events_site on public.ss_events (site_id, created_at desc);

-- Panel daftarlari: mijozlar, moliya, xodimlar, klinika va salon yozuvlari. Egasi istalgan qurilmada ko'radi.
create table if not exists public.ss_notes (
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  key text not null check (length(key) between 1 and 40),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (site_id, key)
);

alter table public.ss_people enable row level security;
alter table public.ss_events enable row level security;
alter table public.ss_notes enable row level security;
revoke all on public.ss_people, public.ss_events, public.ss_notes from anon, authenticated;
grant select, insert, update on public.ss_people, public.ss_events, public.ss_notes to service_role;

-- Admin paneli uchun: sayt mazmunisiz, faqat sonlar.
create or replace view public.ss_site_list with (security_invoker = true) as
  select s.id, s.slug, s.name, coalesce(s.data ->> 'niche', '') as niche, s.published, s.person_id, s.owner_google, s.owner_phone,
    s.created_at, s.updated_at, jsonb_array_length(case when jsonb_typeof(s.data -> 'products') = 'array' then s.data -> 'products' else '[]'::jsonb end) as products,
    count(o.id) as orders, coalesce(sum(o.total) filter (where o.status <> 'bekor'), 0) as total, max(o.created_at) as last_order
  from public.ss_sites s left join public.ss_orders o on o.site_id = s.id group by s.id;

create or replace view public.ss_overview with (security_invoker = true) as
  select (select count(*) from public.ss_people) as people,
    (select count(*) from public.ss_people where created_at >= date_trunc('day', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent') as people_today,
    (select count(*) from public.ss_people where last_seen > now() - interval '7 days') as active,
    (select count(*) from public.ss_sites where published) as sites,
    (select count(*) from public.ss_orders) as orders,
    (select count(*) from public.ss_orders where created_at >= date_trunc('day', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent') as orders_today,
    (select coalesce(sum(total), 0) from public.ss_orders where status <> 'bekor') as total,
    (select count(*) from public.ss_tickets where state = 'yangi') as tickets;
revoke all on public.ss_site_list, public.ss_overview from anon, authenticated;
grant select on public.ss_site_list, public.ss_overview to service_role;

-- To'lovlar: Sayt Studio tariflari uchun (HamyonAPI, HUMO va UZCARD). Karta raqamlari saqlanmaydi.
create table if not exists public.ss_payments (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  site_id uuid not null references public.ss_sites (id) on delete restrict,
  person_id uuid references public.ss_people (id) on delete set null,
  item text not null check (item in ('sayt-start', 'sayt-biznes', 'sayt-pro', 'panel-oy', 'panel-yil')),
  amount bigint not null check (amount > 0),
  payment_id text unique check (length(payment_id) <= 80),
  status text not null default 'pending' check (status in ('pending', 'paid', 'cancel')),
  by_hand boolean not null default false,
  created_at timestamptz not null default now(),
  expire_at timestamptz,
  paid_at timestamptz
);
create index if not exists ss_payments_time on public.ss_payments (created_at desc);
create index if not exists ss_payments_site on public.ss_payments (site_id, created_at desc);
alter table public.ss_sites add column if not exists plan text check (plan is null or plan in ('start', 'biznes', 'pro'));
alter table public.ss_sites add column if not exists panel_until timestamptz;
alter table public.ss_payments enable row level security;
revoke all on public.ss_payments from anon, authenticated;
grant select, insert, update on public.ss_payments to service_role;

-- To'lovni faqat bir marta hisobga oladi: xabar ikki marta kelsa ham muddat ikki marta uzaymaydi.
create or replace function public.ss_pay(p_id uuid, p_hand boolean default false) returns setof public.ss_payments
language plpgsql security invoker set search_path = '' as $$
declare pay public.ss_payments;
begin
  update public.ss_payments set status = 'paid', paid_at = now(), by_hand = p_hand where id = p_id and status <> 'paid' returning * into pay;
  if not found then return; end if;
  if pay.item like 'sayt-%' then
    update public.ss_sites set plan = substr(pay.item, 6) where id = pay.site_id;
  else
    -- Panelning birinchi oyi sovg'a: muddat sayt ochilgandan bir oy keyin boshlanadi.
    update public.ss_sites set panel_until = greatest(coalesce(panel_until, created_at + interval '1 month'), now()) + case pay.item when 'panel-yil' then interval '12 months' else interval '1 month' end where id = pay.site_id;
  end if;
  return next pay;
end $$;
revoke all on function public.ss_pay(uuid, boolean) from public, anon, authenticated;
grant execute on function public.ss_pay(uuid, boolean) to service_role;

-- Connector: do'kon egasi ulagan boshqa dasturlar (HamyonAPI, BILLZ, amoCRM, Bitrix24). Kalitlar shifrlangan holda yotadi, brauzerga hech qachon qaytmaydi.
create table if not exists public.ss_links (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  kind text not null check (kind in ('hamyon', 'billz', 'amocrm', 'bitrix')),
  secret text not null check (length(secret) <= 12000),
  state text not null default 'kutilmoqda' check (state in ('kutilmoqda', 'ulangan', 'xato')),
  title text not null default '' check (length(title) <= 200),
  problem text not null default '' check (length(problem) <= 300),
  info jsonb not null default '{}',
  agreed_at timestamptz,
  synced_at timestamptz,
  created_at timestamptz not null default now(),
  unique (site_id, kind)
);
-- Qaysi buyurtma qaysi CRM'ga ketgan: bitta buyurtma ikki marta yuborilmaydi.
create table if not exists public.ss_sent (
  order_id uuid not null references public.ss_orders (id) on delete cascade,
  kind text not null check (kind in ('amocrm', 'bitrix')),
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  ext_id text check (length(ext_id) <= 80),
  at timestamptz not null default now(),
  primary key (order_id, kind)
);
create index if not exists ss_sent_site on public.ss_sent (site_id, kind, at desc);
-- Mijozning do'konga karta orqali to'lovi. Pul do'kon egasining kartasiga tushadi, karta raqamlari saqlanmaydi.
create table if not exists public.ss_order_pays (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.ss_orders (id) on delete cascade,
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  amount bigint not null check (amount > 0),
  payment_id text not null unique check (length(payment_id) <= 80),
  status text not null default 'pending' check (status in ('pending', 'paid', 'cancel')),
  created_at timestamptz not null default now(),
  expire_at timestamptz not null
);
create index if not exists ss_order_pays_order on public.ss_order_pays (order_id, created_at desc);
create index if not exists ss_order_pays_open on public.ss_order_pays (site_id) where status = 'pending';
alter table public.ss_orders add column if not exists paid_at timestamptz;
alter table public.ss_links enable row level security;
alter table public.ss_sent enable row level security;
alter table public.ss_order_pays enable row level security;
revoke all on public.ss_links, public.ss_sent, public.ss_order_pays from anon, authenticated;
grant select, insert, update, delete on public.ss_links, public.ss_sent to service_role;
grant select, insert, update on public.ss_order_pays to service_role;

-- Ombor: buyurtma kelganda server nima ayirganini yozib qo'yadi, bekor bo'lsa aynan shuni qaytaradi.
alter table public.ss_orders add column if not exists taken jsonb;
alter table public.ss_sent drop constraint if exists ss_sent_kind_check;
alter table public.ss_sent add constraint ss_sent_kind_check check (kind in ('amocrm', 'bitrix', 'billz'));

-- Buyurtma xabari: egasining qaysi qurilmalariga xabar yuboriladi. Kalitlar faqat serverda turadi.
create table if not exists public.ss_devices (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  endpoint text not null check (length(endpoint) between 20 and 1000),
  p256dh text not null check (length(p256dh) <= 200),
  auth text not null check (length(auth) <= 100),
  created_at timestamptz not null default now(),
  unique (site_id, endpoint)
);
alter table public.ss_devices enable row level security;
revoke all on public.ss_devices from anon, authenticated;
grant select, insert, update, delete on public.ss_devices to service_role;

-- Domenlar: bitta satr = bitta domen. Egasi o'z domenini ulaydi yoki bizdan .uz / .com oladi.
create table if not exists public.ss_domains (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  name text not null unique check (name ~ '^[a-z0-9.-]{4,100}$'),
  kind text not null check (kind in ('oz', 'uz', 'com')),
  state text not null check (state in ('tolov', 'olinmoqda', 'band', 'kutilmoqda', 'ulandi')),
  gift boolean not null default false,
  attached boolean not null default false,
  proof jsonb,
  until timestamptz,
  created_at timestamptz not null default now(),
  checked_at timestamptz
);
create index if not exists ss_domains_site on public.ss_domains (site_id);
-- Bitta saytga .uz domeni faqat bir marta sovg'a qilinadi.
create unique index if not exists ss_domains_gift on public.ss_domains (site_id) where gift;
alter table public.ss_domains enable row level security;
revoke all on public.ss_domains from anon, authenticated;
grant select, insert, update, delete on public.ss_domains to service_role;
alter table public.ss_payments drop constraint if exists ss_payments_item_check;
alter table public.ss_payments add constraint ss_payments_item_check check (item in ('sayt-start', 'sayt-biznes', 'sayt-pro', 'panel-oy', 'panel-yil', 'domen-uz', 'domen-com'));

create or replace function public.ss_pay(p_id uuid, p_hand boolean default false) returns setof public.ss_payments
language plpgsql security invoker set search_path = '' as $$
declare pay public.ss_payments;
begin
  update public.ss_payments set status = 'paid', paid_at = now(), by_hand = p_hand where id = p_id and status <> 'paid' returning * into pay;
  if not found then return; end if;
  if pay.item like 'sayt-%' then
    update public.ss_sites set plan = substr(pay.item, 6) where id = pay.site_id;
  elsif pay.item like 'domen-%' then
    -- Yangi domen navbatga o'tadi, olingan domenning muddati bir yilga uzayadi.
    update public.ss_domains set state = case state when 'tolov' then 'olinmoqda' else state end, until = case when until is null then null else greatest(until, now()) + interval '1 year' end
      where id = (select d.id from public.ss_domains d where d.site_id = pay.site_id and d.kind = substr(pay.item, 7) order by (d.state = 'tolov') desc, d.until asc nulls last limit 1);
  else
    -- Panelning birinchi oyi sovg'a: muddat sayt ochilgandan bir oy keyin boshlanadi.
    update public.ss_sites set panel_until = greatest(coalesce(panel_until, created_at + interval '1 month'), now()) + case pay.item when 'panel-yil' then interval '12 months' else interval '1 month' end where id = pay.site_id;
  end if;
  return next pay;
end $$;
revoke all on function public.ss_pay(uuid, boolean) from public, anon, authenticated;
grant execute on function public.ss_pay(uuid, boolean) to service_role;

-- Kompyuter xona bronlari. Bitta satr = bitta bron yoki ta'mirga yopilgan joy; to'liq mazmuni data ichida.
create table if not exists public.ss_klub (
  id bigint generated always as identity primary key,
  site_id uuid not null references public.ss_sites (id) on delete cascade,
  code text not null check (length(code) between 4 and 20),
  branch text not null check (length(branch) <= 60),
  seats int[] not null check (cardinality(seats) between 1 and 40),
  starts timestamptz not null,
  ends timestamptz not null check (ends >= starts),
  holds boolean not null,
  name text not null default '' check (length(name) <= 60),
  phone text not null default '' check (phone = '' or phone ~ '^\+998\d{9}$'),
  data jsonb not null check (length(data::text) <= 12000),
  rev int not null default 1,
  created_at timestamptz not null default now(),
  unique (site_id, code)
);
create index if not exists ss_klub_time on public.ss_klub (site_id, ends);
create index if not exists ss_klub_phone on public.ss_klub (site_id, phone) where phone <> '';
alter table public.ss_klub enable row level security;
revoke all on public.ss_klub from anon, authenticated;
grant select, insert, update, delete on public.ss_klub to service_role;

-- Bron yoziladi yoki o'zgartiriladi. Klub qulflanadi, shuning uchun bitta joy bir vaqtga ikki kishiga sotilmaydi.
create or replace function public.ss_klub_put(p_site uuid, p_id bigint, p_rev int, p_data jsonb) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare
  one public.ss_klub;
  v_seats int[] := array(select jsonb_array_elements_text(p_data -> 'seats')::int);
  v_starts timestamptz := to_timestamp((p_data ->> 'start')::numeric / 1000);
  v_ends timestamptz := to_timestamp((p_data ->> 'end')::numeric / 1000);
  v_holds boolean := coalesce((p_data ->> 'off')::boolean, false) or p_data ->> 'status' in ('new', 'ok', 'in');
  v_lost int[];
begin
  perform pg_advisory_xact_lock(hashtextextended(p_site::text, 7));
  if v_holds then
    select array_agg(distinct seat order by seat) into v_lost
      from public.ss_klub k, unnest(k.seats) seat
      where k.site_id = p_site and k.id <> coalesce(p_id, 0) and k.holds and k.branch = p_data ->> 'branch' and k.starts < v_ends and k.ends > v_starts and seat = any (v_seats);
    if v_lost is not null then return jsonb_build_object('lost', to_jsonb(v_lost)); end if;
  end if;
  if coalesce(p_id, 0) = 0 then
    insert into public.ss_klub (site_id, code, branch, seats, starts, ends, holds, name, phone, data)
      values (p_site, p_data ->> 'code', p_data ->> 'branch', v_seats, v_starts, v_ends, v_holds, coalesce(p_data ->> 'name', ''), coalesce(p_data ->> 'phone', ''), p_data) returning * into one;
  else
    update public.ss_klub set branch = p_data ->> 'branch', seats = v_seats, starts = v_starts, ends = v_ends, holds = v_holds, data = p_data, rev = rev + 1
      where id = p_id and site_id = p_site and rev = p_rev returning * into one;
    if not found then return jsonb_build_object('old', true); end if;
  end if;
  return jsonb_build_object('row', jsonb_build_object('id', one.id, 'rev', one.rev, 'data', one.data));
end $$;
revoke all on function public.ss_klub_put(uuid, bigint, int, jsonb) from public, anon, authenticated;
grant execute on function public.ss_klub_put(uuid, bigint, int, jsonb) to service_role;
