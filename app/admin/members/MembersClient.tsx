'use client';

import { deleteAllMembershipApplicants } from '@/app/actions/admin';
import { exportToExcel } from '@/lib/excel';
import { Button } from '@/components/ui/Button';

export default function MembersClient({ applicants }: { applicants: any[] }) {
  const exportApplications = () => exportToExcel(applicants.map((applicant) => ({
    ID: applicant.id,
    Name: applicant.name,
    Batch: applicant.batch,
    'College Roll Number': applicant.collegeRollNumber,
    'College Mail': applicant.collegeMail,
    'Phone Number': applicant.phone,
    'Applied At': applicant.createdAt ? new Date(applicant.createdAt).toLocaleString() : '',
  })), 'membership_applications');

  async function deleteApplications() {
    if (confirm('Are you sure you want to delete all membership applications? This cannot be undone.')) await deleteAllMembershipApplicants();
  }

  return <div className="flex-col gap-6">
    <div className="responsive-header"><h1 className="text-2xl font-bold">Member Applications</h1><div className="flex gap-2"><Button variant="secondary" onClick={exportApplications}>Export to Excel</Button>{applicants.length > 0 && <Button variant="danger" onClick={deleteApplications}>Delete All</Button>}</div></div>
    <div className="glass-panel" style={{ padding: 0 }}><div className="table-container"><table className="table"><thead><tr><th>Name</th><th>Batch</th><th>College Roll Number</th><th>College Mail</th><th>Phone Number</th><th>Applied At</th></tr></thead><tbody>{applicants.length === 0 ? <tr><td colSpan={6} className="text-center text-muted">No membership applications found.</td></tr> : applicants.map((applicant) => <tr key={applicant.id}><td className="font-bold">{applicant.name}</td><td>{applicant.batch}</td><td>{applicant.collegeRollNumber}</td><td>{applicant.collegeMail}</td><td>{applicant.phone}</td><td>{applicant.createdAt ? new Date(applicant.createdAt).toLocaleString() : '—'}</td></tr>)}</tbody></table></div></div>
  </div>;
}
