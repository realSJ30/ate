import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';

export async function getCurrentAuthUser() {
  if (!isSupabaseConfigured) {
    return null;
  }

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return data.user;
}
