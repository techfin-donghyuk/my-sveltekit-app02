import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, cookies }) => {
  return {
    member: locals.member ?? null,
    theme: cookies.get('theme') ?? 'light'
  };
};
