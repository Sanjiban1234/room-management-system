import type { Metadata } from 'next';
import Image from 'next/image';
import EmptyState from '@/components/public/EmptyState';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';

export const metadata: Metadata = { title: 'Gallery', description: 'Music Club highlights and moments.' };

const images = [{ src: '/hero-image.jpg', alt: 'Music Club gathering' }, { src: '/club_lounge_image.png', alt: 'Music Club space' }];

export default function GalleryPage() {
  return <PublicPageLayout><PageHero eyebrow="Gallery" title="Club moments, collected here.">These images are existing public project assets. Official event and performance photography can be added later.</PageHero><section className="site-shell public-section"><SectionHeading eyebrow="Featured moments" title="A glimpse of the club." /><div className="gallery-grid">{images.map((image) => <figure key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: 'cover' }} /></figure>)}</div></section><section className="site-shell public-section section-border"><EmptyState title="More gallery categories are on their way.">Events, performances, and club activities can be organized here when approved photos are available.</EmptyState></section></PublicPageLayout>;
}
