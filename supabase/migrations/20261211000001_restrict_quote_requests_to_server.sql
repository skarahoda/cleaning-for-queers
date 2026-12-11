-- Quote submissions and staff reads use the server-side service role.
create policy "Deny direct client access to quote requests"
on public.quote_requests
as restrictive
for all
to anon, authenticated
using (false)
with check (false);
