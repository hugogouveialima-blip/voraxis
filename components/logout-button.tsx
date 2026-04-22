import { logout } from '@/app/dashboard/actions';

export function LogoutButton() {
  return (
    <form action={logout}>
      <button className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900">
        Sair
      </button>
    </form>
  );
}
