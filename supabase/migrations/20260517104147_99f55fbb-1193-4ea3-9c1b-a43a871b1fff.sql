
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mobile text not null,
  city text,
  concern text,
  language text default 'en',
  problem_duration text,
  preferred_mode text,
  source text default 'chatbot',
  age text,
  message text,
  chat_summary text,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.leads enable row level security;

-- Anyone can insert a lead (public form / chatbot)
create policy "anyone can insert leads"
on public.leads for insert
to anon, authenticated
with check (true);

-- No public read; admin reads happen server-side via service role
create policy "no public read"
on public.leads for select
to anon
using (false);
