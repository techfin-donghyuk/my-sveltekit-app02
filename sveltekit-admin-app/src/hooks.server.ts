import type { Handle } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { admins } from '@community/shared-core/schema';
import { checkAdminIpAccess } from '$lib/server/ip-policy';
import { getAdminSession } from '$lib/server/session';
import { db } from '$lib/server/db';

export const handle: Handle = async ({ event, resolve }) => {
  const ip = event.getClientAddress();
  event.locals.clientIp = ip;

  const policy = await checkAdminIpAccess(event.request, ip);
  if (!policy.allowed) {
    return new Response('IP restricted', { status: 403 });
  }

  const session = getAdminSession(event.cookies);
  if (session?.scope === 'admin') {
    const admin = await db.query.admins.findFirst({ where: eq(admins.id, session.adminId) });
    if (admin) {
      event.locals.admin = {
        id: admin.id,
        loginId: admin.loginId,
        nickname: admin.nickname,
        isActive: admin.isActive
      };
    }
  }

  return resolve(event);
};
