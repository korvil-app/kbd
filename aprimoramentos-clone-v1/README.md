# K-B.D — aprimoramentos clone v1

Origem: âncora Supabase (página oficial em `fontes.json`: Postgres, Vector, Auth, Storage, Realtime Broadcast/Presence/Postgres changes, RLS), recriada com código nosso local, sem copiar código fechado, logo nem texto literal.

O que faz: tabelas no navegador (criar/inserir/listar), consulta estilo SQL simples `SELECT .. FROM .. WHERE ..` com parser puro testável, auth local de demonstração (SHA-256 via `crypto.subtle`), storage local pequeno com limite avisado, realtime entre abas via `BroadcastChannel`, busca por vetor com cosseno sobre embeddings bag-of-words. Persiste em `localStorage`. Emite `korvil:kbd:mudanca`.

Limites: demo local, não é Postgres/Supabase de servidor; RLS, presença e mudanças de Postgres reais exigem projeto/chave conectados — pronto para conectar, avisando, sem fingir. Pronúncia falada sem ponto/traço.
