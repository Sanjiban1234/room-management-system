import Image from 'next/image';
import BookingForm from '@/components/client/BookingForm';
import ApplicationForm from '@/components/client/ApplicationForm';
import BookingLookup from '@/components/client/BookingLookup';
import PerformanceRegistrationButton from '@/components/client/PerformanceRegistrationButton';
import PublicHeader from '@/components/public/PublicHeader';
import PublicFooter from '@/components/public/PublicFooter';
import SectionHeading from '@/components/public/SectionHeading';
import ActivityCard from '@/components/public/ActivityCard';
import EventCard from '@/components/public/EventCard';
import DynamicImage from '@/components/public/DynamicImage';
import Link from 'next/link';
import { getBlockedDatesSimple } from '@/app/actions/admin';
import { getPublicHomeSettings, getPublicVolunteers, getTimeSlots } from '@/app/actions/client';
import { byDateAsc, getPublishedContent } from '@/lib/content/dynamic';
import { activities as defaultActivities } from '@/lib/content/activities';

// Cache the public page at Vercel's edge and regenerate it at most every five
// minutes. Admin mutations already call revalidatePath('/'), so content changes
// are reflected immediately without making every visitor wait for Firestore.
export const revalidate = 300;

export default async function Home() {
  // These public, independent reads start together. Bookings are deliberately
  // excluded: the client requests only the selected date when it is needed.
  const [volunteers, blockedDates, timeSlots, settings, announcementResult, eventResult, galleryResult, activityResult] = await Promise.all([
    getPublicVolunteers(),
    getBlockedDatesSimple(),
    getTimeSlots(),
    getPublicHomeSettings(),
    getPublishedContent('announcements', 3),
    getPublishedContent('events', 3),
    getPublishedContent('gallery', 6),
    getPublishedContent('activities', 12),
  ]);

  const isCallForVolunteers = settings.callForVolunteers === 'true';
  const isCallForPerformance = settings.callForPerformance === 'true';
  const performanceClosedMessage = settings.performanceRegistrationClosedMessage || 'Performance registration is currently closed.';
  const volunteerTopic = settings.volunteerCallTopic || 'Volunteer Registration';
  const volunteerMessage = settings.volunteerCallMessage || 'We are looking for passionate individuals to join our team. Apply below.';
  const announcements = announcementResult.items.filter((item) => !item.expiresAt || String(item.expiresAt) >= new Date().toISOString().slice(0, 10));
  const today = new Date().toISOString().slice(0, 10);
  const upcomingEvents = byDateAsc(eventResult.items).filter((item) => String(item.date || '') >= today && item.status !== 'completed').slice(0, 3);
  const highlights = galleryResult.items.filter((item) => item.featured).slice(0, 4);
  const activities = activityResult.items.length ? [...activityResult.items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0)) : defaultActivities;

  return (
    <div className="public-site animate-fade-in">
      <PublicHeader />
      <main>
        <section className="site-shell hero-section">
          <div className="hero-copy">
            <p className="eyebrow">ACEM Music Club</p>
            <h1>A place to make music, meet people, and take the stage.</h1>
            <p className="hero-description">Explore the club, reserve practice time, volunteer with the team, or register your next performance.</p>
            <div className="hero-actions">
              <Link href="/register" className="btn btn-primary">Register / Join</Link>
              <Link href="/about" className="btn btn-secondary">Explore the club</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <Image
              src="/hero-image.jpg"
              alt="Music Club gathering"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </section>
        {announcements.length > 0 && <section className="site-shell announcement-list" aria-label="Club announcements">{announcements.map((announcement) => <article key={announcement.id} className={announcement.priority === 'important' ? 'important' : ''}><strong>{String(announcement.title)}</strong><p>{String(announcement.message)}</p></article>)}</section>}

        <section className="site-shell public-section about-preview">
          <div className="about-image"><Image src="/club_lounge_image.png" alt="Music Club space" fill sizes="(max-width: 720px) 100vw, 40vw" style={{ objectFit: 'cover' }} /></div>
          <div>
            <SectionHeading eyebrow="About the club" title="Built around participation, practice, and performance.">
              This website brings the Music Club&apos;s practical registration tools together with a clearer home for club life. Club history, mission, and team information will be added when confirmed by the club.
            </SectionHeading>
            <Link href="/about" className="text-link">Learn more about the club <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="public-section activities-section">
          <div className="site-shell">
            <SectionHeading eyebrow="Ways to take part" title="Make the most of your music club.">These are the club activities supported by the current registration system.</SectionHeading>
            <div className="activity-grid">
              {activities.slice(0, 3).map((activity) => <ActivityCard key={`${String(activity.title)}-${String(activity.category)}`} icon={String(activity.icon)} title={String(activity.title)} category={String(activity.category)}>{String(activity.description)}</ActivityCard>)}
            </div>
            <Link href="/activities" className="text-link activities-link">View activities <span aria-hidden="true">→</span></Link>
          </div>
        </section>

          <section className="site-shell public-section placeholder-section">
            <SectionHeading eyebrow="Events" title="Upcoming events">{upcomingEvents.length ? 'Save the date for the latest club events.' : 'Upcoming events and club announcements will appear here once they are published by the club.'}</SectionHeading>
            {upcomingEvents.length > 0 && <div className="event-grid">{upcomingEvents.map((event) => <EventCard key={event.id} event={{ title: String(event.title), description: String(event.shortDescription || event.description), date: String(event.date), location: String(event.location || ''), coverImage: String(event.coverImage || '') }} />)}</div>}
            <Link href="/events" className="text-link">View events <span aria-hidden="true">→</span></Link>
          </section>

          <section className="site-shell public-section gallery-preview">
            <div><SectionHeading eyebrow="Club highlights" title="Moments made together.">{highlights.length ? 'A selection of published club moments.' : 'A full gallery will be introduced as official club photographs become available.'}</SectionHeading><Link href="/gallery" className="text-link">View gallery <span aria-hidden="true">→</span></Link></div>
            <div className="gallery-image">{highlights[0] ? <DynamicImage src={String(highlights[0].imageUrl)} alt={String(highlights[0].title)} className="gallery-preview-image" /> : <Image src="/club_lounge_image.png" alt="Music Club lounge" fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: 'cover' }} />}</div>
          </section>

          <section className="site-shell public-section placeholder-section">
            <SectionHeading eyebrow="Stories" title="News, recaps, and member moments.">Stories and announcements will be published here in a future update.</SectionHeading>
            <Link href="/blog" className="text-link">Read stories <span aria-hidden="true">→</span></Link>
          </section>

        <section className="registration-intro">
          <div className="site-shell registration-intro-inner">
            <div><p className="eyebrow">Get involved</p><h2>Register / Join the Club</h2><p>Use the existing club system to reserve a room slot, apply as a volunteer, or register a performance.</p></div>
            <div className="registration-intro-actions">
              <Link href="/register" className="btn btn-primary">Register / Join</Link>
              <PerformanceRegistrationButton isRegistrationOpen={isCallForPerformance} closedMessage={performanceClosedMessage} />
              <a href="#booking-status" className="btn btn-secondary">Manage a booking</a>
            </div>
          </div>
        </section>

        <section className="site-shell registration-area">
          <div className="flex-col lg:flex-row gap-8 items-start justify-center">
          <div id="booking" className="glass-panel" style={{ padding: '2.5rem', width: '100%', maxWidth: '600px' }}>
            <div className="text-center" style={{ marginBottom: '2rem' }}>
              <div style={{ fontSize: '1.5rem', display: 'inline-block', padding: '0.5rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(52, 152, 219, 0.1)', color: 'var(--primary-color)', marginBottom: '1rem' }}>📅</div>
              <h2 className="text-2xl font-bold" style={{ marginBottom: '0.5rem' }}>Reserve Your Slot</h2>
              <p className="text-muted">Select your preferred date and available volunteer to reserve your slot.</p>
            </div>
            <BookingForm
              volunteers={volunteers}
              blockedDates={blockedDates}
              timeSlots={timeSlots}
            />
          </div>

          {/* Volunteer Application Section - Conditional */}
          {isCallForVolunteers && (
            <div id="join-us" className="glass-panel" style={{ padding: '2.5rem', width: '100%', maxWidth: '600px' }}>
              <div className="text-center" style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '1.5rem', display: 'inline-block', padding: '0.5rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(46, 204, 113, 0.1)', color: 'var(--success-color)', marginBottom: '1rem' }}>🤝</div>
                <h2 className="text-2xl font-bold" style={{ marginBottom: '0.5rem' }}>{volunteerTopic}</h2>
                <p className="text-muted">{volunteerMessage}</p>
              </div>
              <ApplicationForm />
            </div>
          )}
          </div>

        <div id="booking-status" className="flex justify-center" style={{ marginTop: '2rem' }}>
          <BookingLookup />
        </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
