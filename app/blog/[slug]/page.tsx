import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/public/PageHero';
import PublicPageLayout from '@/components/public/PublicPageLayout';
import { getPublishedBySlug } from '@/lib/content/dynamic';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const story = await getPublishedBySlug('blogPosts', slug); return { title: story ? String(story.title) : 'Story' }; }

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const story = await getPublishedBySlug('blogPosts', slug); if (!story) notFound(); const paragraphs = String(story.content).split(/\n\s*\n/).filter(Boolean); return <PublicPageLayout><PageHero eyebrow="Story" title={String(story.title)}>{String(story.publishedAt || story.createdAt || '')}</PageHero><article className="site-shell public-section story-body">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article></PublicPageLayout>; }
