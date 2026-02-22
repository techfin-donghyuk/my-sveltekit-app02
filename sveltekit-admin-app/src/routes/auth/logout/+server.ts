import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { clearAdminSession } from '$lib/server/session';

export const POST: RequestHandler = async ({ cookies }) => {
  clearAdminSession(cookies);
  throw redirect(302, '/auth/login');
};
