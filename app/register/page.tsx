import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';

export const metadata: Metadata = { title: 'Register / Join', description: 'Choose how you would like to take part in the Music Club.' };

const options = [
  { title: 'Reserve a room', description: 'Reserve an available music-room slot using the current booking system.', href: '/#booking', label: 'Book a Room' },
  { title: 'Become a volunteer', description: 'Apply to help organize and support Music Club activities when applications are open.', href: '/#join-us', label: 'Volunteer' },
  { title: 'Register for performance', description: 'Use the existing performance registration flow when it is opened by the club.', href: '/performance-registration', label: 'Register for Performance' },
];

export default function RegisterPage() {
  return <PublicPageLayout><PageHero eyebrow="Participate" title="Choose how you want to get involved.">This is an entry point to the club’s existing registration tools. It does not duplicate their forms.</PageHero><section className="site-shell public-section"><div className="registration-grid">{options.map((option) => <article className="registration-card" key={option.title}><h2>{option.title}</h2><p>{option.description}</p><Link href={option.href} className="btn btn-primary">{option.label}</Link></article>)}<article className="registration-card muted-card"><h2>Become a member</h2><p>A separate membership application is not present in the current system. This option can connect to an approved membership flow later.</p><span className="btn btn-secondary" aria-disabled="true">Coming soon</span></article></div></section></PublicPageLayout>;
}
