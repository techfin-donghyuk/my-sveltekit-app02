import { and, eq } from 'drizzle-orm';
import { ipDenylistForCommunity } from '@community/shared-core/schema';
import { extractClientIp } from '@community/shared-core/security';
import { db } from './db';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export async function checkCommunityIpAccess(request: Request, remoteAddress?: string | null) {
  const ip = extractClientIp(request.headers, remoteAddress);
  const denied = await db.query.ipDenylistForCommunity.findFirst({
    where: eq(ipDenylistForCommunity.ip, ip)
  });

  if (!denied) {
    return { allowed: true, ip, readOnly: false };
  }

  const method = request.method.toUpperCase();
  const readOnly = SAFE_METHODS.has(method);
  return {
    allowed: readOnly,
    ip,
    readOnly: true,
    reason: readOnly ? undefined : 'Denied by community IP policy'
  };
}
