-- Tabel pesan dan balasan
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.messages (id) on delete cascade,
  user_id uuid not null default auth.uid(),
  author_name text not null check (char_length(btrim(author_name)) between 1 and 40),
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  is_owner boolean not null default false,
  created_at timestamptz not null default now(),
  edited_at timestamptz
);

create index if not exists messages_parent_idx on public.messages (parent_id);
create index if not exists messages_created_idx on public.messages (created_at);

-- GANTI UUID di bawah dengan UUID akun pemilik (Authentication -> Users)
create or replace function public.is_owner()
returns boolean
language sql
stable
as $$
  select coalesce(auth.uid() = '36ac2ee5-76ed-484e-9249-4b6adb3d4a60'::uuid, false)
$$;

-- Penjaga data: server yang menentukan pemilik pesan, status owner, dan waktu
create or replace function public.messages_guard()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'INSERT' then
    new.user_id := auth.uid();
    new.is_owner := public.is_owner();
    new.created_at := now();
    new.edited_at := null;
    if new.is_owner then
      new.author_name := 'Erlang';
    end if;
    -- balasan hanya boleh menempel ke pesan utama (satu tingkat)
    if new.parent_id is not null and exists (
      select 1 from public.messages p where p.id = new.parent_id and p.parent_id is not null
    ) then
      raise exception 'Replies can only be attached to top-level messages';
    end if;
  else
    new.id := old.id;
    new.parent_id := old.parent_id;
    new.user_id := old.user_id;
    new.author_name := old.author_name;
    new.is_owner := old.is_owner;
    new.created_at := old.created_at;
    new.edited_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists messages_guard on public.messages;
create trigger messages_guard
before insert or update on public.messages
for each row execute function public.messages_guard();

-- Aturan akses (RLS)
alter table public.messages enable row level security;

create policy "Anyone can read messages"
  on public.messages for select using (true);

create policy "Signed-in visitors can post"
  on public.messages for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Authors can edit their own messages"
  on public.messages for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Authors and the owner can delete"
  on public.messages for delete to authenticated
  using (auth.uid() = user_id or public.is_owner());

-- Pesan baru muncul langsung tanpa refresh
alter publication supabase_realtime add table public.messages;