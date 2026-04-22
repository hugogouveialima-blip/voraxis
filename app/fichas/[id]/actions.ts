'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

function valueOrNull(formData: FormData, key: string) {
  const value = formData.get(key)?.toString().trim();
  return value ? value : null;
}

export async function updateFicha(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const id = formData.get('id')?.toString();
  const nome = formData.get('nome')?.toString().trim();

  if (!id || !nome) {
    return;
  }

  const { error } = await supabase
    .from('fichas')
    .update({
      nome,
      especie: valueOrNull(formData, 'especie'),
      organizacao: valueOrNull(formData, 'organizacao'),
      dimensao: valueOrNull(formData, 'dimensao')
    })
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard');
  revalidatePath(`/fichas/${id}`);
  redirect(`/fichas/${id}`);
}
