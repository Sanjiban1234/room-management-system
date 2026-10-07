import { getAdminContent } from '@/app/actions/content';
import ContentManager from './ContentManager';
export const dynamic = 'force-dynamic';
export default async function ContentPage() { const [events, blogPosts, announcements, gallery, team] = await Promise.all([getAdminContent('events'), getAdminContent('blogPosts'), getAdminContent('announcements'), getAdminContent('gallery'), getAdminContent('team')]); return <ContentManager initial={{ events, blogPosts, announcements, gallery, team }} />; }
