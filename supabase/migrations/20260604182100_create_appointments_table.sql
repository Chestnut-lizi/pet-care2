create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null,
  phone text not null,
  pet_info text not null,
  service text not null,
  arrival_time time without time zone,
  message text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  source text not null default 'website',
  user_agent text,
  requester_ip inet,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint appointments_owner_name_length check (char_length(owner_name) between 1 and 80),
  constraint appointments_phone_length check (char_length(phone) between 7 and 30),
  constraint appointments_pet_info_length check (char_length(pet_info) between 1 and 300),
  constraint appointments_service_length check (char_length(service) between 1 and 80),
  constraint appointments_message_length check (message is null or char_length(message) <= 1000)
);

create index appointments_created_at_idx on public.appointments (created_at desc);
create index appointments_status_created_at_idx on public.appointments (status, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger appointments_set_updated_at
before update on public.appointments
for each row
execute function public.set_updated_at();

alter table public.appointments enable row level security;
