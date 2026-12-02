import type { Metadata } from 'next';
import Link from 'next/link';
import ActivityCard from '@/components/public/ActivityCard';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { activities } from '@/lib/content/activities';
import { getPublishedContent } from '@/lib/content/dynamic';

export const metadata: Metadata = { title: 'Activities', description: 'Explore ways to practise, perform, and volunteer with the Music Club.' };

export default async function ActivitiesPage() {
  const { items } = await getPublishedContent('activities');
  const displayed = items.length ? [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0)) : activities;
  return <PublicPageLayout><PageHero eyebrow="Activities" title="Find your way to take part.">The current platform supports these practical ways to participate in the Music Club.</PageHero><section className="site-shell public-section"><div className="activity-grid activity-grid-light">{displayed.map((activity) => <ActivityCard key={`${String(activity.title)}-${String(activity.category)}`} icon={String(activity.icon)} title={String(activity.title)} category={String(activity.category)}>{String(activity.description)}</ActivityCard>)}</div></section><section className="site-shell public-section closing-cta"><h2>Choose your next step.</h2><p>Registration options are available from one central place.</p><Link href="/register" className="btn btn-primary">Register / Join</Link></section></PublicPageLayout>;
}
