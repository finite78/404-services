-- 404 SERVICES — staff portal
-- Staff access uses public.profiles.role = 'admin'. Every shop admin can use
-- the staff portal. To add a staff admin, set public.profiles.role = 'admin'
-- for that user:
--   update public.profiles set role = 'admin', updated_at = now() where id = '<user-id>';
-- The page shell is public, but the staff content and per-user state are
-- protected by the RLS policies below.

create table if not exists public.staff_content (
  id text primary key,
  templates jsonb not null default '[]'::jsonb,
  checklist jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.staff_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  statuses jsonb not null default '{}'::jsonb,
  checks jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_staff() from public;
grant execute on function public.is_staff() to authenticated;

alter table public.staff_content enable row level security;
alter table public.staff_state enable row level security;

drop policy if exists "staff read content" on public.staff_content;
create policy "staff read content" on public.staff_content
  for select to authenticated using (public.is_staff());

drop policy if exists "staff read own state" on public.staff_state;
create policy "staff read own state" on public.staff_state
  for select to authenticated using (auth.uid() = user_id and public.is_staff());

drop policy if exists "staff insert own state" on public.staff_state;
create policy "staff insert own state" on public.staff_state
  for insert to authenticated with check (auth.uid() = user_id and public.is_staff());

drop policy if exists "staff update own state" on public.staff_state;
create policy "staff update own state" on public.staff_state
  for update to authenticated using (auth.uid() = user_id and public.is_staff())
  with check (auth.uid() = user_id and public.is_staff());

revoke all on public.staff_content from anon;
revoke all on public.staff_state from anon;
grant select on public.staff_content to authenticated;
grant select, insert, update on public.staff_state to authenticated;

insert into public.staff_content (id, templates, checklist)
values (
  'default',
  '[
    {"title":"Delivery","text":"Thanks for your order! Your key is ready. Please follow the setup guide in your private channel. If you need help, reply here."},
    {"title":"Key not working","text":"Sorry about that. Please send a screenshot of the error and confirm that you followed the setup guide. We will fix it or replace the key under the Working Key Guarantee."},
    {"title":"Refund","text":"We can help under the Working Key Guarantee. Send your invoice ID and a short description of the problem. Bans and change of mind are not covered."},
    {"title":"Out of stock","text":"This product is out of stock right now. Open a ticket on Discord and we will tell you when it is back."}
  ]'::jsonb,
  '[
    "Check new Discord tickets",
    "Check new orders",
    "Check product statuses",
    "Reply to open tickets",
    "Post an update if a product changed"
  ]'::jsonb
)
on conflict (id) do update set
  templates = excluded.templates,
  checklist = excluded.checklist,
  updated_at = now();
