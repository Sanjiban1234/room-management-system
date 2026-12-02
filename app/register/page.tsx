import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { getPublishedContent } from '@/lib/content/dynamic';

export const metadata: Metadata = { title: 'Register / Join', description: 'Choose how you would like to take part in the Music Club.' };

const options = [
  { title: 'Reserve a room', description: 'Reserve an available music-room slot using the current booking system.', href: '/#booking', label: 'Book a Room' },
  { title: 'Become a volunteer', description: 'Apply to help organize and support Music Club activities when applications are open.', href: '/#join-us', label: 'Volunteer' },
  { title: 'Register for performance', description: 'Use the existing performance registration flow when it is opened by the club.', href: '/performance-registration', label: 'Register for Performance' },
];

export default async function RegisterPage() {
  const { items } = await getPublishedContent('registrationOptions');
  const displayed = items.length ? [...items].sort((a, b) => Number(a.order || 0) - Number(b.order || 0)) : options;
  return <PublicPageLayout><PageHero eyebrow="Participate" title="Choose how you want to get involved.">This is an entry point to the club’s existing registration tools. It does not duplicate their forms.</PageHero><section className="site-shell public-section"><div className="registration-grid">{displayed.map((option) => <article className="registration-card" key={`${String(option.title)}-${String(option.href)}`}><h2>{String(option.title)}</h2><p>{String(option.description)}</p><Link href={String(option.href)} className="btn btn-primary">{String(option.label)}</Link></article>)}<article className="registration-card muted-card"><h2>Become a member</h2><p>A separate membership application is not present in the current system. This option can connect to an approved membership flow later.</p><span className="btn btn-secondary" aria-disabled="true">Coming soon</span></article></div></section></PublicPageLayout>;
}
