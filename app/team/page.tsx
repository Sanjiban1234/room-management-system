import type { Metadata } from 'next';
import DynamicImage from '@/components/public/DynamicImage';
import EmptyState from '@/components/public/EmptyState';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { getPublishedContent } from '@/lib/content/dynamic';
export const dynamic = 'force-dynamic'; export const metadata: Metadata = { title: 'Team', description: 'Meet the Music Club committee.' };
export default async function TeamPage() { const { items, error } = await getPublishedContent('team'); const members = [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0)); return <PublicPageLayout><PageHero eyebrow="Committee" title="The people behind the club.">Committee and advisor details appear here when published by the club.</PageHero><section className="site-shell public-section">{error ? <EmptyState title="Team details are unavailable right now.">Please try again later.</EmptyState> : members.length ? <div className="team-grid">{members.map((member) => <article className="team-card" key={member.id}><DynamicImage src={String(member.photoUrl || '')} alt={`${String(member.name)} portrait`} /><p className="eyebrow">{String(member.role)}</p><h2>{String(member.name)}</h2>{Boolean(member.bio) && <p>{String(member.bio)}</p>}</article>)}</div> : <EmptyState title="Committee details will appear here.">The club has not published team information yet.</EmptyState>}</section></PublicPageLayout>; }
