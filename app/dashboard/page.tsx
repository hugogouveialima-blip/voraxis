import { redirect } from 'next/navigation';
import { CreateFichaForm } from '@/components/create-ficha-form';
import { FichasList } from '@/components/fichas-list';
import { LogoutButton } from '@/components/logout-button';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const { data: fichas, error } = await supabase
    .from('fichas')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-brand-100">VORAXIS</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Dashboard de fichas</h1>
          <p className="mt-2 text-sm text-slate-400">Logado como {user.email}</p>
        </div>
        <LogoutButton />
      </header>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Nova ficha</h2>
          <CreateFichaForm />
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Suas fichas</h2>
          <FichasList fichas={fichas ?? []} />
        </div>
      </section>
    </main>
  );
}
