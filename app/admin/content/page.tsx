import { getAdminContent } from '@/app/actions/content';
import ContentManager from './ContentManager';
export const dynamic = 'force-dynamic';
export default async function ContentPage() { const [events, blogPosts, announcements, gallery, team, activities, registrationOptions] = await Promise.all([getAdminContent('events'), getAdminContent('blogPosts'), getAdminContent('announcements'), getAdminContent('gallery'), getAdminContent('team'), getAdminContent('activities'), getAdminContent('registrationOptions')]); return <ContentManager initial={{ events, blogPosts, announcements, gallery, team, activities, registrationOptions }} />; }
