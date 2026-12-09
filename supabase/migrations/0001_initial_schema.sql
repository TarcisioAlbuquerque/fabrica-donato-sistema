-- Donatto · esquema inicial de operación
-- Aplicar en un proyecto Supabase nuevo. No contiene saldos iniciales ficticios.
create extension if not exists pgcrypto;

create type public.product_line as enum ('talitas','grisines');
create type public.order_status as enum ('received','review','confirmed','waiting_production','preparing','ready','pending_delivery','partially_delivered','delivered','cancelled');
create type public.fulfillment_type as enum ('delivery','pickup');
create type public.inventory_movement_type as enum ('opening_balance','production_in','reservation','reservation_release','physical_exit','return_in','discard','count_adjustment','box_opening','correction');
create type public.production_status as enum ('planned','in_progress','closed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'inventory',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  line public.product_line not null,
  flavor text not null,
  package_weight_g integer not null check (package_weight_g > 0),
  units_per_box integer not null check (units_per_box > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(line, flavor)
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  first_name text not null,
  last_name text not null,
  business_name text,
  phone text not null unique,
  locality text,
  grisines_authorized boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id),
  label text,
  address text not null,
  locality text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table public.inventory_balances (
  product_id uuid primary key references public.products(id),
  closed_boxes integer not null default 0 check (closed_boxes >= 0),
  loose_packages integer not null default 0 check (loose_packages >= 0),
  reserved_packages integer not null default 0 check (reserved_packages >= 0),
  updated_at timestamptz not null default now()
);

create table public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  movement_type public.inventory_movement_type not null,
  packages_delta integer not null,
  boxes_delta integer not null default 0,
  loose_delta integer not null default 0,
  reference_type text,
  reference_id uuid,
  reason text not null,
  notes text,
  actor_id uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number bigint generated always as identity unique,
  customer_id uuid not null references public.customers(id),
  status public.order_status not null default 'received',
  fulfillment public.fulfillment_type not null,
  address_id uuid references public.customer_addresses(id),
  requested_date date,
  confirmed_date date,
  customer_note text,
  internal_note text,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  boxes integer not null default 0 check (boxes >= 0),
  units_per_box_snapshot integer not null check (units_per_box_snapshot > 0),
  loose_packages integer not null default 0 check (loose_packages >= 0),
  total_packages integer generated always as (boxes * units_per_box_snapshot + loose_packages) stored,
  created_at timestamptz not null default now()
);

create table public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  from_status public.order_status,
  to_status public.order_status not null,
  description text not null,
  actor_id uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.production_days (
  id uuid primary key default gen_random_uuid(),
  production_date date not null unique,
  status public.production_status not null default 'planned',
  notes text,
  planned_by uuid references public.profiles(id),
  closed_by uuid references public.profiles(id),
  started_at timestamptz,
  closed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.production_items (
  id uuid primary key default gen_random_uuid(),
  production_day_id uuid not null references public.production_days(id) on delete cascade,
  product_id uuid not null references public.products(id),
  planned_batches numeric(8,2) not null check (planned_batches > 0),
  estimated_boxes numeric(8,2),
  actual_closed_boxes integer check (actual_closed_boxes >= 0),
  actual_loose_packages integer check (actual_loose_packages >= 0),
  recipe_water_g numeric(12,2),
  planned_water_g numeric(12,2),
  actual_water_g numeric(12,2),
  recipe_yeast_g numeric(12,2),
  planned_yeast_g numeric(12,2),
  actual_yeast_g numeric(12,2),
  created_at timestamptz not null default now(),
  unique(production_day_id, product_id)
);

create table public.raw_materials (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  consumption_unit text not null,
  purchase_unit text,
  location text,
  minimum_threshold numeric(12,3),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.recipes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  base_batches integer not null default 6 check (base_batches > 0),
  version integer not null default 1,
  is_active boolean not null default true,
  notes text,
  created_at timestamptz not null default now(),
  unique(product_id, version)
);

create table public.recipe_items (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  raw_material_id uuid not null references public.raw_materials(id),
  base_quantity numeric(12,3) not null check (base_quantity >= 0),
  unit text not null default 'g',
  unique(recipe_id, raw_material_id)
);



create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  before_data jsonb,
  after_data jsonb,
  created_at timestamptz not null default now()
);

create index orders_status_created_idx on public.orders(status, created_at desc);
create index orders_customer_idx on public.orders(customer_id, created_at desc);
create index movements_product_created_idx on public.inventory_movements(product_id, created_at desc);
create index production_date_idx on public.production_days(production_date desc);

-- Catálogo aprobado según el relevamiento: 14 sabores de talitas y 7 de grisines. No se insertan clientes, usuarios ni existencias ficticias.
insert into public.products(line, flavor, package_weight_g, units_per_box) values
('talitas','Queso',160,50),('talitas','Orégano',160,50),('talitas','Original',160,50),('talitas','Calabaza',160,50),('talitas','Mix de semillas',160,60),('talitas','Sésamo',160,50),('talitas','Chía',160,50),('talitas','Lino',160,50),('talitas','Salvado',160,50),('talitas','Pizza',160,50),('talitas','Original sin sal',160,50),('talitas','Salvado sin sal',160,50),('talitas','Cebolla',160,50),('talitas','Jamón',160,50),
('grisines','Queso',140,55),('grisines','Jamón',140,55),('grisines','Cebolla',140,55),('grisines','Mix de semillas',140,60),('grisines','Original',140,55),('grisines','Pizza',140,55),('grisines','Orégano',140,55);

-- RLS se activa desde el primer esquema. Las políticas de acceso se agregan
-- junto con la autenticación y los permisos por rol antes de exponer la app.
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.customers enable row level security;
alter table public.customer_addresses enable row level security;
alter table public.inventory_balances enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_events enable row level security;
alter table public.production_days enable row level security;
alter table public.production_items enable row level security;
alter table public.raw_materials enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_items enable row level security;
alter table public.audit_log enable row level security;
