-- Ensure 1 confirmed booking per date for lawns
create or replace function confirm_request(p_id uuid) returns void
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
    if r.event_date is null then raise exception 'date_required'; end if;
    perform pg_advisory_xact_lock(hashtext(r.kind::text || r.event_date::text));
    
    -- Once a date is confirmed for marriage_lawn or party_lawn, NO other booking can be confirmed on that date!
    select count(*) into clash from booking_requests
      where kind = r.kind and status = 'confirmed' and id <> r.id and event_date = r.event_date;
    if clash > 0 then raise exception 'date_already_booked'; end if;

    select count(*) into clash from blocked_dates
      where kind = r.kind and r.event_date between date_from and date_to;
    if clash > 0 then raise exception 'date_blocked'; end if;
  end if;

  perform set_config('app.confirming', 'on', true);
  update booking_requests set status = 'confirmed', confirmed_at = now() where id = p_id;
end $$;
