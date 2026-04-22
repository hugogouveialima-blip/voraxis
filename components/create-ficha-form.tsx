import { createFicha } from '@/app/dashboard/actions';

export function CreateFichaForm() {
  return (
    <form action={createFicha} className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm text-slate-300">Nome</label>
        <input
          name="nome"
          required
          placeholder="Ex.: Kael Voss"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Espécie</label>
        <input name="especie" placeholder="Ex.: Humano" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500" />
      </div>

      <div>
        <label className="mb-1 block text-sm text-slate-300">Organização</label>
        <input name="organizacao" placeholder="Ex.: Ordem Rubra" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500" />
      </div>

      <div className="md:col-span-2">
        <label className="mb-1 block text-sm text-slate-300">Dimensão</label>
        <input name="dimensao" placeholder="Ex.: Nexus Prime" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500" />
      </div>

      <div className="md:col-span-2 flex justify-end">
        <button className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-500">
          Criar ficha
        </button>
      </div>
    </form>
  );
}
