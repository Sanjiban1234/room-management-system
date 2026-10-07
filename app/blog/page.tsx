import type { Metadata } from 'next';
import EmptyState from '@/components/public/EmptyState';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import Link from 'next/link';
import { byDateDesc, getPublishedContent } from '@/lib/content/dynamic';

export const metadata: Metadata = { title: 'Stories', description: 'Music Club news, stories, and announcements.' };

export const dynamic = 'force-dynamic';
export default async function BlogPage() {
  const { items, error } = await getPublishedContent('blogPosts'); const posts = byDateDesc(items);
  return <PublicPageLayout><PageHero eyebrow="Stories" title="News from the Music Club.">Announcements, event recaps, and member stories are shared here when published.</PageHero><section className="site-shell public-section">{error ? <EmptyState title="Stories are unavailable right now.">Please try again later.</EmptyState> : posts.length ? <div className="story-grid">{posts.map((post) => <article key={post.id} className="event-card"><p className="eyebrow">{String(post.publishedAt || post.createdAt || '')}</p><h2>{String(post.title)}</h2><p>{String(post.excerpt)}</p><Link href={`/blog/${post.slug}`} className="text-link">Read more <span aria-hidden="true">→</span></Link></article>)}</div> : <EmptyState title="No stories have been published yet.">Check back soon for approved club news and highlights.</EmptyState>}</section></PublicPageLayout>;
}
