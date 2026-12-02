'use server';

import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/auth';
import { db } from '@/lib/firebase';
import { contentKindSchema, contentSchemas, type ContentKind } from '@/lib/content/dynamic';

async function ensureAdmin() { if (!await getSession()) throw new Error('Unauthorized'); }
const paths = ['/', '/about', '/activities', '/register', '/events', '/blog', '/gallery', '/team', '/admin/content'];
const refresh = () => paths.forEach((path) => revalidatePath(path));

export async function getAdminContent(kind: ContentKind) { await ensureAdmin(); const valid = contentKindSchema.parse(kind); const snapshot = await db.collection(valid).limit(100).get(); return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() })); }
export async function saveContent(kind: ContentKind, raw: unknown) {
  await ensureAdmin(); const validKind = contentKindSchema.parse(kind); const data = contentSchemas[validKind].parse(raw) as any; const now = new Date().toISOString();
  const id = validKind === 'events' || validKind === 'blogPosts' ? data.slug : data.id;
  const payload = { ...data, id: undefined, createdAt: undefined, updatedAt: now, ...(validKind === 'blogPosts' && data.published && !data.publishedAt ? { publishedAt: now } : {}) };
  Object.keys(payload).forEach((key) => payload[key] === undefined && delete payload[key]);
  if (id) { const current = await db.collection(validKind).doc(id).get(); await db.collection(validKind).doc(id).set({ ...payload, createdAt: current.data()?.createdAt || now }, { merge: true }); }
  else await db.collection(validKind).doc().set({ ...payload, createdAt: now });
  refresh(); return { success: true };
}
export async function deleteContent(kind: ContentKind, id: string) { await ensureAdmin(); const validKind = contentKindSchema.parse(kind); if (!id || id.length > 128) throw new Error('Invalid content ID'); await db.collection(validKind).doc(id).delete(); refresh(); }
