import { z } from 'zod';
import { db } from '@/lib/firebase';

const slug = z.string().min(3).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words separated by hyphens');
const optionalUrl = z.union([z.string().url(), z.literal('')]).transform((value) => value || undefined);
const safeLink = z.string().min(1).max(300).refine((value) => value.startsWith('/') || value.startsWith('#') || /^https:\/\//.test(value), 'Use an internal path, anchor, or HTTPS URL');
export const contentKindSchema = z.enum(['events', 'blogPosts', 'announcements', 'gallery', 'team', 'activities', 'registrationOptions']);
export type ContentKind = z.infer<typeof contentKindSchema>;
export const contentSchemas = {
  events: z.object({ id: slug.optional(), title: z.string().min(3).max(140), slug, description: z.string().min(10).max(5000), shortDescription: z.string().max(300).optional(), date: z.string().min(1), endDate: z.string().optional(), location: z.string().max(200).optional(), coverImage: optionalUrl.optional(), status: z.enum(['upcoming', 'ongoing', 'completed', 'cancelled']), featured: z.boolean(), published: z.boolean() }),
  blogPosts: z.object({ id: slug.optional(), title: z.string().min(3).max(160), slug, excerpt: z.string().min(10).max(400), content: z.string().min(10).max(20000), coverImage: optionalUrl.optional(), author: z.string().max(100).optional(), published: z.boolean(), featured: z.boolean() }),
  announcements: z.object({ id: z.string().optional(), title: z.string().min(3).max(140), message: z.string().min(3).max(1000), priority: z.enum(['normal', 'important']), expiresAt: z.string().optional(), published: z.boolean() }),
  gallery: z.object({ id: z.string().optional(), title: z.string().min(2).max(140), description: z.string().max(400).optional(), imageUrl: z.string().url(), eventId: z.string().max(100).optional(), category: z.string().min(2).max(60), featured: z.boolean(), published: z.boolean() }),
  team: z.object({ id: z.string().optional(), name: z.string().min(2).max(100), role: z.string().min(2).max(100), bio: z.string().max(1000).optional(), photoUrl: optionalUrl.optional(), order: z.coerce.number().int().min(0).max(999), socialLinks: z.string().max(500).optional(), published: z.boolean() }),
  activities: z.object({ id: z.string().optional(), title: z.string().min(2).max(100), description: z.string().min(5).max(500), icon: z.string().min(1).max(10), category: z.string().min(2).max(60), order: z.coerce.number().int().min(0).max(999), published: z.boolean() }),
  registrationOptions: z.object({ id: z.string().optional(), title: z.string().min(2).max(100), description: z.string().min(5).max(500), href: safeLink, label: z.string().min(2).max(60), order: z.coerce.number().int().min(0).max(999), published: z.boolean() }),
} as const;

export type PublicContent = Record<string, unknown> & { id: string; published?: boolean };
const toRecord = (doc: any): PublicContent => ({ id: doc.id, ...doc.data() });
const published = (items: PublicContent[]) => items.filter((item) => item.published === true);

export async function getPublishedContent(kind: ContentKind, limit = 24) {
  try { const snapshot = await db.collection(kind).where('published', '==', true).limit(limit).get(); return { items: published(snapshot.docs.map(toRecord)), error: false }; }
  catch (error) { console.error(`Public ${kind} read failed`, error); return { items: [] as PublicContent[], error: true }; }
}
export async function getPublishedBySlug(kind: 'events' | 'blogPosts', slugValue: string) {
  try { const doc = await db.collection(kind).doc(slugValue).get(); if (!doc.exists || doc.data()?.published !== true) return null; return toRecord(doc); }
  catch (error) { console.error(`Public ${kind} detail failed`, error); return null; }
}
export function byDateAsc(items: PublicContent[]) { return [...items].sort((a, b) => String(a.date || '').localeCompare(String(b.date || ''))); }
export function byDateDesc(items: PublicContent[]) { return [...items].sort((a, b) => String(b.publishedAt || b.createdAt || '').localeCompare(String(a.publishedAt || a.createdAt || ''))); }
