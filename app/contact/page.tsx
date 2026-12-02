import type { Metadata } from 'next';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';
import { contactContent } from '@/lib/content/contact';

export const metadata: Metadata = { title: 'Contact', description: 'Contact information for the Music Club.' };

export default function ContactPage() {
  return <PublicPageLayout><PageHero eyebrow="Contact" title="Stay connected with the club.">Official contact details will be shared here as soon as they are confirmed by the club committee.</PageHero><section className="site-shell public-section contact-grid"><div><SectionHeading eyebrow="Club contact" title="Contact details need confirmation." /><p className="contact-note">No official public email, location, or social accounts were found in the current project. This page is prepared to display them when supplied.</p></div><dl className="contact-list"><div><dt>Institution</dt><dd>{contactContent.institution}</dd></div><div><dt>Email</dt><dd>{contactContent.email || 'To be confirmed'}</dd></div><div><dt>Club location</dt><dd>{contactContent.location || 'To be confirmed'}</dd></div><div><dt>Social channels</dt><dd>{contactContent.socialLinks.length ? 'Available soon' : 'To be confirmed'}</dd></div></dl></section></PublicPageLayout>;
}
