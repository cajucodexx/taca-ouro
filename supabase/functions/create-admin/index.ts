// Edge Function "create-admin": só um administrador autenticado pode criar outro.
// A chave service_role é injectada pelo Supabase e nunca vai para o site.
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u, error: ue } = await sb.auth.getUser(token);
    if (ue || !u?.user) return json({ error: "Sessão inválida. Entre de novo." }, 401);
    const { data: ok } = await sb.from("admins").select("user_id").eq("user_id", u.user.id).maybeSingle();
    if (!ok) return json({ error: "Sem permissão de administrador." }, 403);

    const { email, password } = await req.json();
    if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) return json({ error: "Email inválido." }, 400);
    if (typeof password !== "string" || password.length < 6) return json({ error: "A palavra-passe precisa de 6 ou mais caracteres." }, 400);

    const { data, error } = await sb.auth.admin.createUser({ email: email.trim(), password, email_confirm: true });
    if (error) return json({ error: /already|registered/i.test(error.message) ? "Este email já tem conta." : error.message }, 400);
    const { error: e2 } = await sb.from("admins").insert({ user_id: data.user.id });
    if (e2) return json({ error: e2.message }, 400);
    return json({ ok: true });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
