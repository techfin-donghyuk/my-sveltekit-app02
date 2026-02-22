import type { Handle } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { members } from '@community/shared-core/schema';
import { onlineMemberKey } from '@community/shared-core/redis';
import { checkCommunityIpAccess } from '$lib/server/ip-policy';
import { getMemberSession } from '$lib/server/session';
import { db } from '$lib/server/db';
import { redis } from '$lib/server/redis';

export const handle: Handle = async ({ event, resolve }) => {
  const clientIp = event.getClientAddress();
  event.locals.clientIp = clientIp;

  const policy = await checkCommunityIpAccess(event.request, clientIp);
  if (!policy.allowed) {
    return new Response('IP restricted', { status: 403 });
  }

  const session = getMemberSession(event.cookies);
  if (session?.scope === 'member') {
    const member = await db.query.members.findFirst({ where: eq(members.id, session.memberId) });
    if (member) {
      event.locals.member = {
        id: member.id,
        email: member.email,
        nickname: member.nickname,
        approvalStatus: member.approvalStatus,
        isWithdrawn: member.isWithdrawn
      };
      await redis.set(onlineMemberKey(member.id), Date.now().toString(), 'EX', 60 * 5);
    }
  }

  return resolve(event);
};
