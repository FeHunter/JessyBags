import { createClient } from 'jsr:@supabase/supabase-js@2';

const URL_SUPABASE = Deno.env.get('URL_SUPABASE');
const SERVICE_ROLE_KEY_SUPABASE = Deno.env.get('SERVICE_ROLE_KEY_SUPABASE');

// CREATE CLIENT
const supabase = createClient(URL_SUPABASE, SERVICE_ROLE_KEY_SUPABASE);
export async function getAuthenticatedUser(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) throw new Error('Token ausente');
  const { data, error } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
  if (error || !data?.user) throw new Error('Usuário não autenticado');
  return data.user;
}