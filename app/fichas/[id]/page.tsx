import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { EditFichaForm } from '@/components/edit-ficha-form';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/lib/supabase/types';

type Ficha = Database['public']['Tables']['fichas']['Row'];

export default async function FichaPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const { data, error } = await supabase
    .from('fichas')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single();

  if (error || !data) {
    notFound();
  }

  const ficha = data as Ficha;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-6 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-brand-100">Editor</p>
          <h1 className="mt-2 text-3xl font-bold text-white">{ficha.nome}</h1>
        </div>

        <Link
          href="/dashboard"
          className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500"
        >
          Voltar
        </Link>
      </div>

      <EditFichaForm ficha={ficha} />
    </main>
  );
}
