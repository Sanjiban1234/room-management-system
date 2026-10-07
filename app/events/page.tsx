import type { Metadata } from 'next';
import EmptyState from '@/components/public/EmptyState';
import EventCard from '@/components/public/EventCard';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';
import { pastEvents, upcomingEvents } from '@/lib/content/events';

export const metadata: Metadata = { title: 'Events', description: 'Upcoming and past Music Club events.' };

export default function EventsPage() {
  return <PublicPageLayout><PageHero eyebrow="Events" title="What’s coming up.">Official event details will be published here as they are confirmed by the club.</PageHero><section className="site-shell public-section"><SectionHeading eyebrow="Upcoming" title="Upcoming events" />{upcomingEvents.length ? <div className="event-grid">{upcomingEvents.map((event) => <EventCard key={event.title} event={event} />)}</div> : <EmptyState title="No upcoming events at the moment.">Please check back for club announcements and performance opportunities.</EmptyState>}</section><section className="site-shell public-section section-border"><SectionHeading eyebrow="Archive" title="Past events" />{pastEvents.length ? <div className="event-grid">{pastEvents.map((event) => <EventCard key={event.title} event={event} />)}</div> : <EmptyState title="Past event highlights will appear here.">The club can publish approved recaps and event moments in a future update.</EmptyState>}</section></PublicPageLayout>;
}
