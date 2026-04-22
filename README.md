# VORAXIS

MVP simples e funcional de fichas de RPG com Next.js App Router + Supabase.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase Auth (Google)
- Supabase Postgres

## 1) Instalação

```bash
npm install
cp .env.example .env.local
```

Preencha `.env.local` com:

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 2) Banco

Abra o SQL Editor do Supabase e rode o conteúdo de `supabase.sql`.

## 3) Ativar login com Google

### No Google Cloud

Crie um OAuth Client do tipo **Web application** e configure:

- Authorized JavaScript origins:
  - `http://localhost:3000`
  - sua URL de produção
- Authorized redirect URIs:
  - URL de callback do Supabase mostrada na tela do provider Google no dashboard do Supabase

### No Supabase

Em **Authentication > Providers > Google**:

- habilite o provider
- cole o Client ID
- cole o Client Secret

Em **Authentication > URL Configuration**:

- Site URL: `http://localhost:3000`
- Redirect URLs:
  - `http://localhost:3000/auth/callback`
  - sua URL de produção + `/auth/callback`

## 4) Rodar localmente

```bash
npm run dev
```

Acesse `http://localhost:3000`.

## Fluxo do app

- usuário entra com Google
- callback troca o `code` por sessão real
- `/dashboard` lista apenas fichas com `user_id` do usuário logado
- criação salva `user_id` automaticamente
- edição e exclusão exigem `id` + `user_id`
- RLS reforça no banco que cada usuário só acessa os próprios dados

## Estrutura principal

- `app/page.tsx` → tela de login
- `app/dashboard/page.tsx` → dashboard privado
- `app/fichas/[id]/page.tsx` → editor
- `app/dashboard/actions.ts` → criar, deletar e logout
- `app/fichas/[id]/actions.ts` → atualizar ficha
- `middleware.ts` → refresh da sessão e bloqueio de rotas privadas
- `supabase.sql` → tabela + RLS
