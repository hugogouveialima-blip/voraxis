create extension if not exists pgcrypto;

create table if not exists public.fichas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nome text not null,
  especie text,
  organizacao text,
  dimensao text,
  created_at timestamptz not null default now()
);

create index if not exists fichas_user_id_idx on public.fichas (user_id);
create index if not exists fichas_created_at_idx on public.fichas (created_at desc);

alter table public.fichas enable row level security;

create policy "Users can view their own fichas"
on public.fichas
for select
using ((select auth.uid()) = user_id);

create policy "Users can insert their own fichas"
on public.fichas
for insert
with check ((select auth.uid()) = user_id);

create policy "Users can update their own fichas"
on public.fichas
for update
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own fichas"
on public.fichas
for delete
using ((select auth.uid()) = user_id);
