import type { Metadata } from 'next';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import MembershipApplicationForm from '@/components/client/MembershipApplicationForm';
import { db } from '@/lib/firebase';

export const metadata: Metadata = { title: 'Become a Member', description: 'Apply for Music Club membership.' };
export const dynamic = 'force-dynamic';

export default async function MemberRegistrationPage() {
  const setting = await db.collection('systemSettings').doc('memberRegistrationOpen').get();
  const isOpen = setting.data()?.value === 'true';
  return <PublicPageLayout><PageHero eyebrow="Membership" title="Become a member.">Join the Music Club community by submitting your application.</PageHero><section className="site-shell public-section" style={{ maxWidth: '720px' }}>{isOpen ? <MembershipApplicationForm /> : <div className="glass-panel text-center" style={{ padding: '2rem' }}><h2 className="text-2xl font-bold">We are not recruiting currently</h2><p className="text-muted" style={{ marginTop: '0.75rem' }}>Please check back later for membership opportunities.</p></div>}</section></PublicPageLayout>;
}
