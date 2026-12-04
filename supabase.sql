create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  service text not null,
  budget text,
  timeline text,
  call_date date,
  message text not null,
  status text not null default 'new'
);
alter table enquiries enable row level security; -- no policies: only the server key can write
