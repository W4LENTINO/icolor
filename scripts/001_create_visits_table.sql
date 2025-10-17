-- Create visits table to track page visits
create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamp with time zone default now(),
  user_agent text,
  created_at timestamp with time zone default now()
);

-- Enable RLS (though we'll allow public inserts for tracking)
alter table public.visits enable row level security;

-- Allow anyone to insert visits (for tracking)
create policy "visits_insert_public"
  on public.visits for insert
  with check (true);

-- Only allow authenticated users to view visits
create policy "visits_select_authenticated"
  on public.visits for select
  using (auth.uid() is not null);

-- Create index for faster date queries
create index if not exists visits_visited_at_idx on public.visits(visited_at desc);
