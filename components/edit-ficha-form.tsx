import { updateFicha } from '@/app/fichas/[id]/actions';
import type { Database } from '@/lib/supabase/types';

type Ficha = Database['public']['Tables']['fichas']['Row'];

export function EditFichaForm({ ficha }: { ficha: Ficha }) {
  return (
    <form action={updateFicha} className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20">
      <input type="hidden" name="id" value={ficha.id} />

      <div>
        <label className="mb-1 block text-sm text-slate-300">Nome</label>
        <input
          name="nome"
          defaultValue={ficha.nome}
          required
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Espécie</label>
        <input
          name="especie"
          defaultValue={ficha.especie ?? ''}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Organização</label>
        <input
          name="organizacao"
          defaultValue={ficha.organizacao ?? ''}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Dimensão</label>
        <input
          name="dimensao"
          defaultValue={ficha.dimensao ?? ''}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100"
        />
      </div>

      <div className="flex justify-end">
        <button className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-500">
          Salvar manualmente
        </button>
      </div>
    </form>
  );
}
