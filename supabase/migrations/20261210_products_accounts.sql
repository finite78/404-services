-- 404 SERVICES — editable products and customer accounts

create table if not exists public.site_products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  active boolean not null default true,
  sort int not null default 100,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.site_products enable row level security;

drop policy if exists "public read active products" on public.site_products;
create policy "public read active products" on public.site_products
  for select to anon, authenticated using (active = true);

drop policy if exists "staff manage products" on public.site_products;
create policy "staff manage products" on public.site_products
  for all to authenticated using (public.is_staff()) with check (public.is_staff());

revoke all on public.site_products from anon;
grant select on public.site_products to anon;
grant select, insert, update, delete on public.site_products to authenticated;

drop policy if exists "staff update content" on public.staff_content;
create policy "staff update content" on public.staff_content
  for update to authenticated using (public.is_staff()) with check (public.is_staff());
grant update on public.staff_content to authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), split_part(new.email, '@', 1)),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
