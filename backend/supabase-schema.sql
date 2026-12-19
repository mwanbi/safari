-- Production PostgreSQL / Supabase Schema for safari
-- Generated automatically by Web Copilot Studio

create extension if not exists "pgcrypto";

create table if not exists public.safari_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  category text default 'general',
  amount_kes numeric(12, 2) default 0,
  status text default 'active',
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table public.safari_records enable row level security;

create policy "Users can view own records" on public.safari_records
  for select using (auth.uid() = user_id);

create policy "Users can insert own records" on public.safari_records
  for insert with check (auth.uid() = user_id);

-- M-Pesa Daraja STK Push Transactions Ledger
create table if not exists public.mpesa_transactions (
  id uuid primary key default gen_random_uuid(),
  merchant_request_id text,
  checkout_request_id text unique,
  phone_number text not null,
  amount_kes numeric(12, 2) not null,
  mpesa_receipt_number text,
  result_code int default 0,
  status text default 'PENDING',
  created_at timestamptz default now()
);

alter table public.mpesa_transactions enable row level security;