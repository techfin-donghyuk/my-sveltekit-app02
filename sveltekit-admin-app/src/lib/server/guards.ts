import { redirect, error } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

export function requireAdmin(event: RequestEvent) {
  if (!event.locals.admin) throw redirect(302, '/auth/login');
  if (!event.locals.admin.isActive) throw error(403, 'inactive admin');
  return event.locals.admin;
}
