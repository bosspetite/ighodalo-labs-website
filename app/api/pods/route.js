import { handleIntakeRequest } from '../../../lib/intake-request.mjs';

export const runtime = 'nodejs';

export async function POST(request) {
  return handleIntakeRequest(request, { kind: 'pod', route: '/api/pods' });
}
