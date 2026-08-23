-- Luna Jewelry database schema
-- Run this in the Supabase SQL Editor (exactly once on a new project).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10, 2) not null check (price >= 0),
  image_url text not null,
  category text not null,
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address text not null,
  shipping_city text not null,
  shipping_postal_code text not null,
  note text,
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  -- Secret token so only the customer who placed the order can view it.
  confirmation_token uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0)
);

create index if not exists products_category_idx on public.products (category);
create index if not exists order_items_order_id_idx on public.order_items (order_id);
create index if not exists order_items_product_id_idx on public.order_items (product_id);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Catalog is public. Customer addresses, phones, and orders are NOT.
-- The service role (used only by Next.js API routes) bypasses RLS.
-- ---------------------------------------------------------------------------

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- No SELECT / INSERT / UPDATE / DELETE policies on orders or order_items.
-- That means the anon and authenticated keys cannot read customer data.

grant select on table public.products to anon, authenticated;
grant all on table public.products to service_role;
grant all on table public.orders to service_role;
grant all on table public.order_items to service_role;
grant usage, select on all sequences in schema public to service_role;

-- ---------------------------------------------------------------------------
-- Atomic order creation
-- The API still validates input in TypeScript. This function is the
-- source of truth for prices, stock, and the saved total.
-- ---------------------------------------------------------------------------

create or replace function public.place_order(
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_shipping_address text,
  p_shipping_city text,
  p_shipping_postal_code text,
  p_note text,
  p_items jsonb
)
returns table (
  order_id uuid,
  confirmation_token uuid,
  order_total numeric
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_token uuid;
  v_total numeric(10, 2) := 0;
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
begin
  if p_items is null or jsonb_array_length(p_items) = 0 then
    raise exception 'At least one product is required';
  end if;

  -- Lock the product rows, verify they exist, check stock, and
  -- add up the real database prices. Client prices are ignored.
  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item->>'quantity')::integer;

    if v_qty is null or v_qty <= 0 then
      raise exception 'Quantity must be greater than 0';
    end if;

    select * into v_product
    from public.products
    where id = (v_item->>'productId')::uuid
    for update;

    if not found then
      raise exception 'Product not found: %', v_item->>'productId';
    end if;

    if v_product.stock < v_qty then
      raise exception 'Insufficient stock for %', v_product.name;
    end if;

    v_total := v_total + (v_product.price * v_qty);
  end loop;

  insert into public.orders (
    customer_name,
    customer_email,
    customer_phone,
    shipping_address,
    shipping_city,
    shipping_postal_code,
    note,
    total,
    status
  )
  values (
    p_customer_name,
    p_customer_email,
    p_customer_phone,
    p_shipping_address,
    p_shipping_city,
    p_shipping_postal_code,
    nullif(trim(coalesce(p_note, '')), ''),
    v_total,
    'pending'
  )
  returning id, orders.confirmation_token into v_order_id, v_token;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item->>'quantity')::integer;

    update public.products
    set stock = stock - v_qty
    where id = (v_item->>'productId')::uuid
    returning * into v_product;

    insert into public.order_items (order_id, product_id, quantity, unit_price)
    values (v_order_id, v_product.id, v_qty, v_product.price);
  end loop;

  order_id := v_order_id;
  confirmation_token := v_token;
  order_total := v_total;
  return next;
end;
$$;

revoke all on function public.place_order(
  text, text, text, text, text, text, text, jsonb
) from public;

revoke all on function public.place_order(
  text, text, text, text, text, text, text, jsonb
) from anon, authenticated;

grant execute on function public.place_order(
  text, text, text, text, text, text, text, jsonb
) to service_role;
