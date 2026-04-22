'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

function valueOrNull(formData: FormData, key: string) {
  const value = formData.get(key)?.toString().trim();
  return value ? value : null;
}

export async function createFicha(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const nome = formData.get('nome')?.toString().trim();

  if (!nome) {
    return;
  }

  const { error } = await supabase.from('fichas').insert({
    user_id: user.id,
    nome,
    especie: valueOrNull(formData, 'especie'),
    organizacao: valueOrNull(formData, 'organizacao'),
    dimensao: valueOrNull(formData, 'dimensao')
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard');
}

export async function deleteFicha(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const id = formData.get('id')?.toString();

  if (!id) {
    return;
  }

  const { error } = await supabase.from('fichas').delete().eq('id', id).eq('user_id', user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard');
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}
