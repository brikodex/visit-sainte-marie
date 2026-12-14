-- Create the first Auth user in Supabase, replace the email below, then run this SQL.
insert into public.profiles (id, display_name, role)
select id, coalesce(raw_user_meta_data->>'full_name', email), 'super_admin'
from auth.users
where lower(email) = lower('REPLACE_WITH_ADMIN_EMAIL')
on conflict (id) do update set role = 'super_admin', updated_at = now();
