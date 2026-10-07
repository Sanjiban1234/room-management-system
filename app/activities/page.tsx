import type { Metadata } from 'next';
import Link from 'next/link';
import ActivityCard from '@/components/public/ActivityCard';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { activities } from '@/lib/content/activities';

export const metadata: Metadata = { title: 'Activities', description: 'Explore ways to practise, perform, and volunteer with the Music Club.' };

export default function ActivitiesPage() {
  return <PublicPageLayout><PageHero eyebrow="Activities" title="Find your way to take part.">The current platform supports these practical ways to participate in the Music Club.</PageHero><section className="site-shell public-section"><div className="activity-grid activity-grid-light">{activities.map((activity) => <ActivityCard key={activity.title} icon={activity.icon} title={activity.title} category={activity.category}>{activity.description}</ActivityCard>)}</div></section><section className="site-shell public-section closing-cta"><h2>Choose your next step.</h2><p>Registration options are available from one central place.</p><Link href="/register" className="btn btn-primary">Register / Join</Link></section></PublicPageLayout>;
}
