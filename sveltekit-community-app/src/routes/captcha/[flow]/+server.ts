import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createCaptcha } from '$lib/server/captcha';

export const GET: RequestHandler = async ({ params, url }) => {
  const flow = params.flow;
  if (flow !== 'signup' && flow !== 'password-reset') {
    throw error(404, 'invalid flow');
  }

  const id = url.searchParams.get('id');
  if (!id) {
    throw error(400, 'captcha id is required');
  }

  const captcha = await createCaptcha(flow, id);
  return new Response(captcha.data, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-store'
    }
  });
};
