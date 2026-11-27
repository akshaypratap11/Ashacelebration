create extension if not exists pgcrypto;

create type request_kind as enum ('marriage_lawn','party_lawn','hotel');
create type request_status as enum ('new','contacted','visit_scheduled','quoted','confirmed','declined','cancelled','completed','lapsed');
create type day_slot as enum ('day','night','full_day');
create type staff_role as enum ('owner','manager','staff');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  role staff_role not null default 'staff',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table room_types (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  total_rooms int not null check (total_rooms >= 0),
  max_adults int not null,
  max_children int not null default 0,
  active boolean not null default true
);

create table booking_requests (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  kind request_kind not null,
  status request_status not null default 'new',
  name text not null,
  phone text not null,
  email text,
  event_type text,
  event_date date,
  date_flexible boolean not null default false,
  slot day_slot,
  guests int,
  room_type_id uuid references room_types(id),
  check_in date,
  check_out date,
  adults int,
  children int default 0,
  rooms_count int default 1,
  message text,
  locale text default 'en',
  source text,
  ip_hash text,
  assigned_to uuid references profiles(id),
  follow_up_at timestamptz,
  public_note text,
  decline_reason text,
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hotel_dates check (kind <> 'hotel' or (check_in is not null and check_out > check_in)),
  constraint lawn_date check (kind = 'hotel' or date_flexible or (event_date is not null and slot is not null))
);
create index on booking_requests (status, created_at desc);
create index on booking_requests (kind, event_date);
create index on booking_requests (room_type_id, check_in, check_out);

create table blocked_dates (
  id uuid primary key default gen_random_uuid(),
  kind request_kind not null,
  room_type_id uuid references room_types(id),
  rooms_blocked int,            -- hotel only; null = all rooms of that type
  date_from date not null,
  date_to date not null check (date_to >= date_from),
  slot day_slot not null default 'full_day',
  reason text,
  created_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

create table request_notes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references booking_requests(id) on delete cascade,
  author_id uuid references profiles(id),
  body text not null,
  created_at timestamptz not null default now()
);

create table activity_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  request_id uuid references booking_requests(id) on delete set null,
  action text not null,
  meta jsonb,
  created_at timestamptz not null default now()
);

create table app_settings (
  key text primary key,
  value text not null
);

create table rate_limits (
  key text primary key,
  hits int not null default 1,
  window_start timestamptz not null default now()
);

-- helpers
create function staff_role_of() returns staff_role language sql stable security definer set search_path = public as $$
  select role from profiles where id = auth.uid() and active
$$;
create function is_staff() returns boolean language sql stable security definer set search_path = public as $$
  select staff_role_of() is not null
$$;
create function is_manager() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(staff_role_of() in ('owner','manager'), false)
$$;
create function is_owner() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(staff_role_of() = 'owner', false)
$$;

-- atomic rate limiter; returns true when the caller is LIMITED
create function hit_rate_limit(p_key text, p_max int, p_window interval) returns boolean
language plpgsql security definer set search_path = public as $$
declare h int;
begin
  insert into rate_limits(key, hits, window_start) values (p_key, 1, now())
  on conflict (key) do update set
    hits = case when rate_limits.window_start < now() - p_window then 1 else rate_limits.hits + 1 end,
    window_start = case when rate_limits.window_start < now() - p_window then now() else rate_limits.window_start end
  returning hits into h;
  return h > p_max;
end $$;
revoke all on function hit_rate_limit(text,int,interval) from public, anon, authenticated;

-- guard: only confirm_request may set status 'confirmed'; staff role limits
create function guard_request_update() returns trigger language plpgsql security definer set search_path = public as $$
declare v_role staff_role;
begin
  new.updated_at := now();
  if auth.uid() is null then return new; end if;   -- service role / scheduled jobs
  select role into v_role from profiles where id = auth.uid() and active;
  if v_role is null then raise exception 'forbidden'; end if;
  if new.ref <> old.ref or new.kind <> old.kind then raise exception 'immutable_field'; end if;
  if new.status is distinct from old.status then
    if new.status = 'confirmed' and coalesce(current_setting('app.confirming', true), '') <> 'on' then
      raise exception 'use_confirm_request';
    end if;
    if v_role = 'staff' and new.status not in ('contacted','visit_scheduled','quoted') then
      raise exception 'forbidden_status';
    end if;
  end if;
  return new;
end $$;
create trigger trg_guard_request before update on booking_requests
  for each row execute function guard_request_update();

-- activity log
create function log_request_change() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into activity_log(actor_id, request_id, action, meta)
    values (auth.uid(), new.id, 'created', jsonb_build_object('kind', new.kind));
  elsif new.status is distinct from old.status then
    insert into activity_log(actor_id, request_id, action, meta)
    values (auth.uid(), new.id, 'status_changed', jsonb_build_object('from', old.status, 'to', new.status));
  end if;
  return new;
end $$;
create trigger trg_log_request after insert or update on booking_requests
  for each row execute function log_request_change();

-- the ONLY way to confirm a request
create function confirm_request(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  r booking_requests;
  d date;
  used int;
  blocked int;
  total int;
  clash int;
begin
  if not is_manager() then raise exception 'forbidden'; end if;
  select * into r from booking_requests where id = p_id for update;
  if not found then raise exception 'not_found'; end if;
  if r.status in ('confirmed','declined','cancelled','completed','lapsed') then
    raise exception 'invalid_status';
  end if;

  if r.kind = 'hotel' then
    if r.room_type_id is null then raise exception 'room_type_required'; end if;
    perform pg_advisory_xact_lock(hashtext('room:' || r.room_type_id::text));
    select total_rooms into total from room_types where id = r.room_type_id;
    for d in select g::date from generate_series(r.check_in::timestamp, (r.check_out - 1)::timestamp, interval '1 day') g loop
      select coalesce(sum(rooms_count), 0) into used from booking_requests
        where kind = 'hotel' and status = 'confirmed' and room_type_id = r.room_type_id
          and id <> r.id and check_in <= d and check_out > d;
      select coalesce(sum(coalesce(rooms_blocked, total)), 0) into blocked from blocked_dates
        where kind = 'hotel' and room_type_id = r.room_type_id and d between date_from and date_to;
      if used + blocked + coalesce(r.rooms_count, 1) > total then
        raise exception 'rooms_not_available';
      end if;
    end loop;
  else
    if r.event_date is null or r.slot is null then raise exception 'date_required'; end if;
    perform pg_advisory_xact_lock(hashtext(r.kind::text || r.event_date::text));
    select count(*) into clash from booking_requests
      where kind = r.kind and status = 'confirmed' and id <> r.id and event_date = r.event_date
        and (slot = 'full_day' or r.slot = 'full_day' or slot = r.slot);
    if clash > 0 then raise exception 'date_not_available'; end if;
    select count(*) into clash from blocked_dates
      where kind = r.kind and r.event_date between date_from and date_to
        and (slot = 'full_day' or r.slot = 'full_day' or slot = r.slot);
    if clash > 0 then raise exception 'date_blocked'; end if;
  end if;

  perform set_config('app.confirming', 'on', true);
  update booking_requests set status = 'confirmed', confirmed_at = now() where id = p_id;
end $$;
revoke all on function confirm_request(uuid) from public, anon;
grant execute on function confirm_request(uuid) to authenticated;

-- row level security everywhere; anon gets NO policies
alter table profiles enable row level security;
alter table room_types enable row level security;
alter table booking_requests enable row level security;
alter table blocked_dates enable row level security;
alter table request_notes enable row level security;
alter table activity_log enable row level security;
alter table app_settings enable row level security;
alter table rate_limits enable row level security;

create policy p_prof_read on profiles for select using (is_staff());
create policy p_prof_write on profiles for all using (is_owner()) with check (is_owner());

create policy p_room_read on room_types for select using (is_staff());
create policy p_room_write on room_types for all using (is_manager()) with check (is_manager());

create policy p_req_read on booking_requests for select using (is_staff());
create policy p_req_update on booking_requests for update using (is_staff()) with check (is_staff());
create policy p_req_delete on booking_requests for delete using (is_owner());

create policy p_block_read on blocked_dates for select using (is_staff());
create policy p_block_write on blocked_dates for all using (is_manager()) with check (is_manager());

create policy p_note_read on request_notes for select using (is_staff());
create policy p_note_insert on request_notes for insert with check (is_staff() and author_id = auth.uid());

create policy p_log_read on activity_log for select using (is_staff());

create policy p_set_read on app_settings for select using (is_staff());
create policy p_set_write on app_settings for all using (is_owner()) with check (is_owner());

-- no policies on rate_limits: only service role / security definer functions touch it

alter publication supabase_realtime add table booking_requests;
