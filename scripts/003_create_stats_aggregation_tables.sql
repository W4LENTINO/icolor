-- Create table for daily statistics aggregation
create table if not exists public.daily_stats (
  id uuid primary key default gen_random_uuid(),
  stat_date date not null unique,
  visit_count integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create table for hourly statistics
create table if not exists public.hourly_stats (
  id uuid primary key default gen_random_uuid(),
  stat_hour timestamp with time zone not null unique,
  visit_count integer default 0,
  created_at timestamp with time zone default now()
);

-- Create table for weekly statistics
create table if not exists public.weekly_stats (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  week_number integer not null,
  visit_count integer default 0,
  week_start date not null,
  week_end date not null,
  created_at timestamp with time zone default now(),
  unique(year, week_number)
);

-- Create table for monthly statistics
create table if not exists public.monthly_stats (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  month integer not null,
  visit_count integer default 0,
  created_at timestamp with time zone default now(),
  unique(year, month)
);

-- Create table for yearly statistics
create table if not exists public.yearly_stats (
  id uuid primary key default gen_random_uuid(),
  year integer not null unique,
  visit_count integer default 0,
  created_at timestamp with time zone default now()
);

-- Enable RLS on all stats tables
alter table public.daily_stats enable row level security;
alter table public.hourly_stats enable row level security;
alter table public.weekly_stats enable row level security;
alter table public.monthly_stats enable row level security;
alter table public.yearly_stats enable row level security;

-- Allow authenticated users to read stats
create policy "daily_stats_select_authenticated" on public.daily_stats for select using (auth.uid() is not null);
create policy "hourly_stats_select_authenticated" on public.hourly_stats for select using (auth.uid() is not null);
create policy "weekly_stats_select_authenticated" on public.weekly_stats for select using (auth.uid() is not null);
create policy "monthly_stats_select_authenticated" on public.monthly_stats for select using (auth.uid() is not null);
create policy "yearly_stats_select_authenticated" on public.yearly_stats for select using (auth.uid() is not null);

-- Create indexes for faster queries
create index if not exists daily_stats_date_idx on public.daily_stats(stat_date desc);
create index if not exists hourly_stats_hour_idx on public.hourly_stats(stat_hour desc);
create index if not exists weekly_stats_year_week_idx on public.weekly_stats(year desc, week_number desc);
create index if not exists monthly_stats_year_month_idx on public.monthly_stats(year desc, month desc);
create index if not exists yearly_stats_year_idx on public.yearly_stats(year desc);

-- Function to aggregate visits into hourly stats
create or replace function aggregate_hourly_stats()
returns void
language plpgsql
security definer
as $$
begin
  insert into public.hourly_stats (stat_hour, visit_count)
  select 
    date_trunc('hour', visited_at) as stat_hour,
    count(*) as visit_count
  from public.visits
  where visited_at >= now() - interval '48 hours'
  group by date_trunc('hour', visited_at)
  on conflict (stat_hour) 
  do update set visit_count = excluded.visit_count;
end;
$$;

-- Function to aggregate visits into daily stats
create or replace function aggregate_daily_stats()
returns void
language plpgsql
security definer
as $$
begin
  insert into public.daily_stats (stat_date, visit_count, updated_at)
  select 
    date(visited_at) as stat_date,
    count(*) as visit_count,
    now() as updated_at
  from public.visits
  group by date(visited_at)
  on conflict (stat_date) 
  do update set 
    visit_count = excluded.visit_count,
    updated_at = excluded.updated_at;
end;
$$;
