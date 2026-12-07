import { db } from '@/lib/firebase';
import MembersClient from './MembersClient';

export const dynamic = 'force-dynamic';

export default async function MembersPage() {
  const snapshot = await db.collection('membershipApplicants').orderBy('createdAt', 'desc').get();
  return <MembersClient applicants={snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }))} />;
}
