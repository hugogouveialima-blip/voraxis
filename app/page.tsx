import { redirect } from 'next/navigation';
import { GoogleSignInButton } from '@/components/google-sign-in-button';
import { createClient } from '@/lib/supabase/server';

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16">
      <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <section className="space-y-6">
          <span className="inline-flex rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">
            VORAXIS
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Suas fichas de RPG em um painel simples, real e persistente.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Login com Google, dados salvos no Supabase e acesso isolado por usuário usando user_id.
            </p>
          </div>
          <GoogleSignInButton />
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/40">
          <h2 className="text-xl font-semibold text-white">MVP incluído</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>• Login real com Google via Supabase Auth</li>
            <li>• Dashboard privado</li>
            <li>• CRUD básico de fichas</li>
            <li>• Filtro por user_id</li>
            <li>• RLS no banco para reforçar o isolamento dos dados</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
