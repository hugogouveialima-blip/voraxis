'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { defaultFichaData } from '@/lib/defaults/ficha';

export async function createFicha() {
  const supabase = await createClient();

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/');
  }

  const { data, error } = await supabase
    .from('fichas')
    .insert({
      user_id: user.id,
      nome: 'Nova Ficha',
      especie: null,
      organizacao: null,
      dimensao: null,

      pontos_totais: 0,
      tipos_poder: [],

      data: defaultFichaData,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error(error.message);
  }

  revalidatePath('/dashboard');
  redirect(`/fichas/${data.id}`);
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

  const { error } = await supabase
    .from('fichas')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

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
