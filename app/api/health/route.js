import { checkDatabaseHealth } from '../../../lib/integrations.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const db = await checkDatabaseHealth();
  const status = db.ok ? 200 : 503;
  return Response.json(
    {
      ok: db.ok,
      service: 'ighodalo-labs-website',
      database: db.driver,
      timestamp: new Date().toISOString()
    },
    { status, headers: { 'Cache-Control': 'no-store' } }
  );
}
