import { eq } from 'drizzle-orm';
import { extractClientIp } from '@community/shared-core/security';
import { ipAllowlistForAdmin } from '@community/shared-core/schema';
import { db } from './db';

export async function checkAdminIpAccess(request: Request, remoteAddress?: string | null) {
  const ip = extractClientIp(request.headers, remoteAddress);
  const matched = await db.query.ipAllowlistForAdmin.findFirst({ where: eq(ipAllowlistForAdmin.ip, ip) });
  return {
    allowed: Boolean(matched),
    ip,
    reason: matched ? undefined : 'Admin IP not allowlisted'
  };
}
