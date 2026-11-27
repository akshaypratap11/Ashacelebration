-- Enable extensions for cron scheduling and HTTP requests
create extension if not exists pg_net;
create extension if not exists pg_cron;

-- Store default lapse_days setting
insert into app_settings (key, value)
values ('lapse_days', '30')
on conflict (key) do nothing;

-- Function to securely invoke daily-digest function using Vault
create or replace function invoke_daily_digest() returns void
language plpgsql security definer as $$
declare
  v_url text;
  v_secret text;
begin
  -- Read from Supabase Vault
  begin
    select decrypted_secret into v_url from vault.decrypted_secrets where name = 'daily_digest_url' limit 1;
    select decrypted_secret into v_secret from vault.decrypted_secrets where name = 'cron_secret' limit 1;
  exception when others then
    v_url := null;
    v_secret := null;
  end;

  -- Fallback to app_settings if not in Vault
  if v_url is null then
    select value into v_url from app_settings where key = 'daily_digest_url';
  end if;
  if v_secret is null then
    select value into v_secret from app_settings where key = 'cron_secret';
  end if;

  if v_url is not null and v_secret is not null then
    perform net.http_post(
      url := v_url,
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-cron-secret', v_secret
      ),
      body := '{}'::jsonb
    );
  end if;
end $$;

-- Schedule cron job at 08:00 IST (02:30 UTC) every day
do $$
begin
  if not exists (select 1 from cron.job where jobname = 'daily-digest-job') then
    perform cron.schedule(
      'daily-digest-job',
      '30 2 * * *',
      'select invoke_daily_digest()'
    );
  end if;
end $$;
