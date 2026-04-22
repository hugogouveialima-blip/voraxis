'use client';

import { createClient } from '@/lib/supabase/browser';

export function GoogleSignInButton() {
  const handleLogin = async () => {
    const supabase = createClient();

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogin}
      className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
    >
      Entrar com Google
    </button>
  );
}
