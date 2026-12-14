# Taça de Ouro ISPTEC: site do campeonato

Ficheiros: index.html, css/style.css, js/ (config, core, seed, app), supabase/ (schema.sql, seed.sql).

## Como pôr a funcionar
1. Crie um projecto no Supabase. No SQL Editor, execute supabase/schema.sql.
2. Authentication > Users > Add user: crie a conta de cada administrador. Em Providers > Email, desligue "Enable sign ups".
3. Autorize os administradores (última linha comentada do schema.sql, trocando os emails).
4. Clique em Connect (topo do projecto) ou abra Settings > API Keys. Copie o Project URL e a chave publishable (sb_publishable_...) para js/config.js. Nunca use a chave secret.
5. (Opcional) Para ver o site com dados, execute supabase/seed.sql, ou entre como administrador e use "Carregar demonstração".
6. Hospede a pasta inteira (GitHub Pages, Netlify, Vercel...).

## Criar administradores pelo site (Admin > Administradores)
1. SQL Editor: execute supabase/admins.sql (uma vez).
2. Edge Functions > Deploy a new function > Via Editor: nome create-admin, cole supabase/functions/create-admin/index.ts e faça Deploy.
3. Nas definições da função, desligue "Verify JWT with legacy secret" (a função já valida a sessão e a permissão).
O primeiro administrador continua a ser criado pelo passos 2 e 3 acima.

## Dados reais
Entre em Admin e use "Apagar tudo" (pede um segundo clique para confirmar). Depois cadastre equipas e jogadores.
Para regenerar a demonstração: node tools/gerar-seed.js

## Identidade visual (v3)
Cores, tipografia e espaçamentos estão no topo de css/style.css (variáveis em :root). Logótipo e selo do patrocinador em assets/.
Os dados de prémios e informações do evento (data, local, horário, inscrição) estão em js/app.js (V.inicio e PRZ).
