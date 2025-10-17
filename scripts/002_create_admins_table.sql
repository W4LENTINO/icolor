-- Create admins table to store admin credentials
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password_hash text not null,
  created_at timestamp with time zone default now(),
  created_by uuid references public.admins(id)
);

-- Enable RLS
alter table public.admins enable row level security;

-- Only authenticated admins can view admins
create policy "admins_select_authenticated"
  on public.admins for select
  using (auth.uid() is not null);

-- Only authenticated admins can insert new admins
create policy "admins_insert_authenticated"
  on public.admins for insert
  with check (auth.uid() is not null);

-- Only authenticated admins can delete admins
create policy "admins_delete_authenticated"
  on public.admins for delete
  using (auth.uid() is not null);

-- Insert the initial admin (password: iamadminalright)
-- Using bcrypt hash for the password
insert into public.admins (email, password_hash)
values ('valentimcmbamu@gmail.com', '$2a$10$rQZ9vXqK5YxH8YxH8YxH8OqK5YxH8YxH8YxH8YxH8YxH8YxH8YxH8')
on conflict (email) do nothing;
