import type { Metadata } from 'next';
import EmptyState from '@/components/public/EmptyState';
import EventCard from '@/components/public/EventCard';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';
import { byDateAsc, getPublishedContent } from '@/lib/content/dynamic';

export const metadata: Metadata = { title: 'Events', description: 'Upcoming and past Music Club events.' };

export const dynamic = 'force-dynamic';
export default async function EventsPage() {
  const { items, error } = await getPublishedContent('events'); const today = new Date().toISOString().slice(0, 10); const sorted = byDateAsc(items); const upcoming = sorted.filter((event) => String(event.date || '') >= today && event.status !== 'completed'); const past = sorted.filter((event) => !upcoming.includes(event));
  return <PublicPageLayout><PageHero eyebrow="Events" title="What’s coming up.">Official event details are published here when confirmed by the club.</PageHero><section className="site-shell public-section"><SectionHeading eyebrow="Upcoming" title="Upcoming events" />{error ? <EmptyState title="Events are unavailable right now.">Please try again later.</EmptyState> : upcoming.length ? <div className="event-grid">{upcoming.map((event) => <EventCard key={event.id} event={{ title: String(event.title), description: String(event.shortDescription || event.description), date: String(event.date), location: String(event.location || ''), coverImage: String(event.coverImage || '') }} />)}</div> : <EmptyState title="No upcoming events at the moment.">Please check back for club announcements and performance opportunities.</EmptyState>}</section><section className="site-shell public-section section-border"><SectionHeading eyebrow="Archive" title="Past events" />{!error && past.length ? <div className="event-grid">{past.map((event) => <EventCard key={event.id} event={{ title: String(event.title), description: String(event.shortDescription || event.description), date: String(event.date), location: String(event.location || ''), coverImage: String(event.coverImage || '') }} />)}</div> : <EmptyState title="Past event highlights will appear here.">The club can publish approved recaps and event moments in a future update.</EmptyState>}</section></PublicPageLayout>;
}
