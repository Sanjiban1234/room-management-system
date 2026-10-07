import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { stories } from '@/lib/content/blog';

export const dynamicParams = false;
export function generateStaticParams() { return stories.map((story) => ({ slug: story.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const story = stories.find((item) => item.slug === slug); return { title: story ? story.title : 'Story' }; }

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const story = stories.find((item) => item.slug === slug); if (!story) notFound(); return <PublicPageLayout><PageHero eyebrow={story.category} title={story.title}>{story.date}</PageHero><article className="site-shell public-section story-body">{story.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article></PublicPageLayout>; }
