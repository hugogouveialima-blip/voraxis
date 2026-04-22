import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold text-white">Ficha não encontrada</h1>
      <p className="text-slate-400">Ela pode não existir ou não pertencer ao usuário autenticado.</p>
      <Link href="/dashboard" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
        Voltar ao dashboard
      </Link>
    </main>
  );
}
