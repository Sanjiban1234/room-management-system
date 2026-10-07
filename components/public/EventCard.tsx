import type { ClubEvent } from '@/lib/content/events';

export default function EventCard({ event }: { event: ClubEvent }) {
  return <article className="event-card"><p className="eyebrow">{event.date || 'Date to be announced'}</p><h2>{event.title}</h2><p>{event.description}</p>{event.location && <p className="event-location">{event.location}</p>}{event.href && <a className="text-link" href={event.href}>Learn more <span aria-hidden="true">→</span></a>}</article>;
}
