import Link from 'next/link';
import { deleteFicha } from '@/app/dashboard/actions';
import type { Database } from '@/lib/supabase/types';

type Ficha = Database['public']['Tables']['fichas']['Row'];

export function FichasList({ fichas }: { fichas: Ficha[] }) {
  if (fichas.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
        Você ainda não criou nenhuma ficha.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {fichas.map((ficha) => (
        <div key={ficha.id} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/20">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-white">{ficha.nome}</h3>
              <p className="text-sm text-slate-400">Espécie: {ficha.especie || '—'}</p>
              <p className="text-sm text-slate-400">Organização: {ficha.organizacao || '—'}</p>
              <p className="text-sm text-slate-400">Dimensão: {ficha.dimensao || '—'}</p>
            </div>

            <div className="flex gap-2">
              <Link
                href={`/fichas/${ficha.id}`}
                className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-brand-500 hover:text-white"
              >
                Editar
              </Link>

              <form action={deleteFicha}>
                <input type="hidden" name="id" value={ficha.id} />
                <button className="rounded-xl border border-rose-800 px-4 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-950/60">
                  Deletar
                </button>
              </form>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
