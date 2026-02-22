import { error, redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

export function requireMember(event: RequestEvent) {
  if (!event.locals.member) {
    throw redirect(302, '/auth/login');
  }
  return event.locals.member;
}

export function requireApprovedMember(event: RequestEvent) {
  const member = requireMember(event);
  if (member.isWithdrawn) {
    throw error(403, 'withdrawn member');
  }
  if (member.approvalStatus !== 'approved') {
    throw error(403, 'member approval required');
  }
  return member;
}
