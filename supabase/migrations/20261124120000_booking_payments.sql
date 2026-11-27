-- Migration: Add advance and payments tracking
alter table booking_requests 
  add column if not exists advance_paid numeric default 0,
  add column if not exists total_deal_amount numeric default 0;

create table if not exists booking_payments (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references booking_requests(id) on delete cascade,
  amount numeric not null check (amount >= 0),
  payment_method text not null default 'Cash',
  payment_type text not null default 'advance',
  notes text,
  recorded_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

alter table booking_payments enable row level security;

drop policy if exists p_pay_read on booking_payments;
create policy p_pay_read on booking_payments for select using (is_staff());

drop policy if exists p_pay_insert on booking_payments;
create policy p_pay_insert on booking_payments for insert with check (is_staff());

drop policy if exists p_pay_update on booking_payments;
create policy p_pay_update on booking_payments for update using (is_staff()) with check (is_staff());

drop policy if exists p_pay_delete on booking_payments;
create policy p_pay_delete on booking_payments for delete using (is_owner());

grant select, insert, update, delete on booking_payments to authenticated;
