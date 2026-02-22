import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { clearMemberSession } from '$lib/server/session';

export const POST: RequestHandler = async ({ cookies }) => {
  clearMemberSession(cookies);
  throw redirect(302, '/');
};
