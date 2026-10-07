import type { Metadata } from 'next';
import EmptyState from '@/components/public/EmptyState';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { stories } from '@/lib/content/blog';

export const metadata: Metadata = { title: 'Stories', description: 'Music Club news, stories, and announcements.' };

export default function BlogPage() {
  return <PublicPageLayout><PageHero eyebrow="Stories" title="News from the Music Club.">Announcements, event recaps, and member stories will be shared here when they are ready to publish.</PageHero><section className="site-shell public-section">{stories.length ? <div className="story-grid">{stories.map((story) => <article key={story.slug} className="event-card"><p className="eyebrow">{story.category} · {story.date}</p><h2>{story.title}</h2><p>{story.excerpt}</p></article>)}</div> : <EmptyState title="No stories have been published yet.">Check back soon for approved club news and highlights.</EmptyState>}</section></PublicPageLayout>;
}
