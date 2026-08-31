import { getSupabaseAdminClient } from '../../../lib/supabase/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.from('applications').select('id', { count: 'exact', head: true }).limit(1);

    if (error) {
      return Response.json({ ok: false, message: 'Supabase connection unavailable.' }, { status: 503 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, message: 'Supabase connection unavailable.' }, { status: 503 });
  }
}
