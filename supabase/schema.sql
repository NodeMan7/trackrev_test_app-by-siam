create table if not exists profiles (
  clerk_user_id text primary key,
  email text,
  credits integer not null default 0 check (credits >= 0),
  created_at timestamptz not null default now()
);

create table if not exists purchases (
  stripe_session_id text primary key,
  clerk_user_id text not null references profiles(clerk_user_id),
  credits integer not null,
  amount_cents integer not null,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;
alter table purchases enable row level security;
-- No policies: only the Worker (service role) reads/writes.

-- Idempotent: Stripe retries webhooks, a session is only credited once.
create or replace function grant_credits(p_user text, p_session text, p_credits int, p_amount int)
returns boolean language plpgsql security definer as $$
begin
  insert into profiles (clerk_user_id) values (p_user) on conflict do nothing;
  insert into purchases (stripe_session_id, clerk_user_id, credits, amount_cents)
    values (p_session, p_user, p_credits, p_amount) on conflict do nothing;
  if not found then return false; end if;
  update profiles set credits = credits + p_credits where clerk_user_id = p_user;
  return true;
end $$;
revoke all on function grant_credits from public, anon, authenticated;
