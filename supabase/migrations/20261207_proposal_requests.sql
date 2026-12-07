-- Homepage free-proposal forms.
-- 1. The hero form accepts a website OR an email, so email becomes optional when a website is given.
-- 2. "Graphic design" joins the service list (the homepage offers nine services).
-- Until this runs, proposal requests that carry an email for the other eight services still store
-- correctly; website-only and Graphic design requests are rejected by the old constraints.

alter table public.contact_submissions
  add column if not exists website text check (website is null or char_length(website) <= 254);

alter table public.contact_submissions alter column email drop not null;

alter table public.contact_submissions
  drop constraint if exists contact_submissions_contact_detail_check;
alter table public.contact_submissions
  add constraint contact_submissions_contact_detail_check check (email is not null or website is not null);

alter table public.contact_submissions
  drop constraint if exists contact_submissions_service_interest_check;
alter table public.contact_submissions
  add constraint contact_submissions_service_interest_check check (service_interest in (
    'Web development', 'Mobile app development', 'UI/UX design', 'Graphic design', 'Digital marketing',
    'Search engine optimization', 'Lead generation', 'E-commerce solutions',
    'Virtual assistance', 'Not sure yet', 'Something else'
  ));

drop policy if exists "Public can submit contact enquiries" on public.contact_submissions;
create policy "Public can submit contact enquiries"
on public.contact_submissions for insert to anon
with check (
  status = 'New' and
  char_length(full_name) between 2 and 100 and
  (email is null or char_length(email) between 3 and 254) and
  (email is not null or website is not null) and
  char_length(message) between 20 and 3000
);
