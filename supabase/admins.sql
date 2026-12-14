-- Gestão de administradores a partir do site (listar e remover). Execute uma vez no SQL Editor.
create or replace function public.list_admins()
returns table(user_id uuid, email text)
language sql security definer set search_path = public, auth stable
as $$ select a.user_id, u.email::text from public.admins a join auth.users u on u.id = a.user_id
      where public.is_admin() order by u.email $$;

create or replace function public.remove_admin(uid uuid)
returns void
language plpgsql security definer set search_path = public, auth
as $$ begin
  if not public.is_admin() then raise exception 'Sem permissão'; end if;
  if uid = auth.uid() then raise exception 'Não pode remover a sua própria conta'; end if;
  delete from public.admins where user_id = uid;
end $$;

revoke execute on function public.list_admins() from public, anon;
revoke execute on function public.remove_admin(uuid) from public, anon;
grant execute on function public.list_admins() to authenticated;
grant execute on function public.remove_admin(uuid) to authenticated;
