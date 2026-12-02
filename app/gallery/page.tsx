import type { Metadata } from 'next';
import EmptyState from '@/components/public/EmptyState';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import SectionHeading from '@/components/public/SectionHeading';
import DynamicImage from '@/components/public/DynamicImage';
import { getPublishedContent } from '@/lib/content/dynamic';

export const metadata: Metadata = { title: 'Gallery', description: 'Music Club highlights and moments.' };

export const dynamic = 'force-dynamic';
export default async function GalleryPage() {
  const { items, error } = await getPublishedContent('gallery');
  return <PublicPageLayout><PageHero eyebrow="Gallery" title="Club moments, collected here.">Official event and performance photography appears here when published.</PageHero><section className="site-shell public-section"><SectionHeading eyebrow="Featured moments" title="A glimpse of the club." />{error ? <EmptyState title="Gallery items are unavailable right now.">Please try again later.</EmptyState> : items.length ? <div className="gallery-grid">{items.map((image) => <figure key={image.id}><DynamicImage src={String(image.imageUrl)} alt={String(image.title)} /><figcaption>{String(image.title)}</figcaption></figure>)}</div> : <EmptyState title="No gallery moments have been published yet.">Approved event and activity photos will appear here.</EmptyState>}</section></PublicPageLayout>;
}
