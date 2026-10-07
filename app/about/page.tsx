import type { Metadata } from 'next';
import Link from 'next/link';
import ActivityCard from '@/components/public/ActivityCard';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';
import { activities } from '@/lib/content/activities';
import { clubContent } from '@/lib/content/club';

export const metadata: Metadata = { title: 'About', description: 'Learn about the ACEM Music Club and ways to participate.' };

export default function AboutPage() {
  return <PublicPageLayout>
    <PageHero eyebrow="About the club" title="A home for music on campus.">{clubContent.about}</PageHero>
    <section className="site-shell public-section two-column-copy"><SectionHeading eyebrow="Our place" title="Made for students who want to take part.">The current club system supports room practice, performance registration, and volunteer participation. Approved club history and committee information can be added here when available.</SectionHeading><div className="detail-panel"><p className="eyebrow">Content note</p><p>Mission and vision copy below is clearly marked as editable placeholder content, not an official statement.</p></div></section>
    <section className="site-shell public-section mission-grid"><article><p className="eyebrow">Mission</p><h2>Support participation through music.</h2><p>{clubContent.mission}</p></article><article><p className="eyebrow">Vision</p><h2>Grow a welcoming creative community.</h2><p>{clubContent.vision}</p></article></section>
    <section className="public-section activities-section"><div className="site-shell"><SectionHeading eyebrow="Participation" title="What members can do.">The activities below reflect the current club platform.</SectionHeading><div className="activity-grid">{activities.map((activity) => <ActivityCard key={activity.title} icon={activity.icon} title={activity.title} category={activity.category}>{activity.description}</ActivityCard>)}</div></div></section>
    <section className="site-shell public-section closing-cta"><SectionHeading eyebrow="Take part" title="Ready to get involved?">Explore the available ways to participate through the Music Club registration system.</SectionHeading><Link href="/register" className="btn btn-primary">Join the Music Club</Link></section>
  </PublicPageLayout>;
}
