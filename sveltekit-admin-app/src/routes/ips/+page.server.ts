import type { Actions, PageServerLoad } from './$types';
import { eq } from 'drizzle-orm';
import { ipAllowlistForAdmin, ipDenylistForCommunity } from '@community/shared-core/schema';
import { db } from '$lib/server/db';
import { requireAdmin } from '$lib/server/guards';

export const load: PageServerLoad = async (event) => {
  requireAdmin(event);
  return {
    allowlist: await db.query.ipAllowlistForAdmin.findMany({ orderBy: (t, { asc }) => [asc(t.id)] }),
    denylist: await db.query.ipDenylistForCommunity.findMany({ orderBy: (t, { asc }) => [asc(t.id)] })
  };
};

export const actions: Actions = {
  addAllow: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    await db.insert(ipAllowlistForAdmin).values({ ip: String(form.get('ip') ?? '').trim() });
    return { done: true };
  },
  removeAllow: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    await db.delete(ipAllowlistForAdmin).where(eq(ipAllowlistForAdmin.id, Number(form.get('id') ?? '0')));
    return { done: true };
  },
  addDeny: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    await db.insert(ipDenylistForCommunity).values({ ip: String(form.get('ip') ?? '').trim() });
    return { done: true };
  },
  removeDeny: async (event) => {
    requireAdmin(event);
    const form = await event.request.formData();
    await db.delete(ipDenylistForCommunity).where(eq(ipDenylistForCommunity.id, Number(form.get('id') ?? '0')));
    return { done: true };
  }
};
