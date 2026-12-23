drop policy if exists "Leitura de artigos" on public.artigos;
drop policy if exists "Somente administrador cria" on public.artigos;
drop policy if exists "Somente administrador edita" on public.artigos;
drop policy if exists "Somente administrador exclui" on public.artigos;

create policy "Leitura de artigos"
on public.artigos for select
to anon, authenticated
using (
  publicado = true
  or auth.jwt()->>'email' = 'rodriguesoliveiradekauan@gmail.com'
);

create policy "Somente administrador cria"
on public.artigos for insert
to authenticated
with check (
  auth.jwt()->>'email' = 'rodriguesoliveiradekauan@gmail.com'
  and autor = auth.uid()
);

create policy "Somente administrador edita"
on public.artigos for update
to authenticated
using (
  auth.jwt()->>'email' = 'rodriguesoliveiradekauan@gmail.com'
)
with check (
  auth.jwt()->>'email' = 'rodriguesoliveiradekauan@gmail.com'
);

create policy "Somente administrador exclui"
on public.artigos for delete
to authenticated
using (
  auth.jwt()->>'email' = 'rodriguesoliveiradekauan@gmail.com'
);
