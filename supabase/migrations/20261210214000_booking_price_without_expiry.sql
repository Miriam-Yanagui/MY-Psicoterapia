-- Keep the approved 600 MXN rate for new holds without a calendar cutoff.
-- Existing holds, appointments and payments retain their stored amounts.
create or replace function public.session_price_minor(p_at timestamptz default now())
returns integer
language sql stable security invoker set search_path = ''
as $$
  select 60000;
$$;
