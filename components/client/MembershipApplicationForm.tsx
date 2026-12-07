'use client';

import { useState } from 'react';
import { createMembershipApplication } from '@/app/actions/client';
import { membershipApplicationSchema } from '@/lib/schemas';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function MembershipApplicationForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const form = new FormData(event.currentTarget);
    const data = {
      name: String(form.get('name') || ''),
      batch: String(form.get('batch') || ''),
      collegeRollNumber: String(form.get('collegeRollNumber') || ''),
      collegeMail: String(form.get('collegeMail') || ''),
      phone: String(form.get('phone') || '').replace(/[^0-9+\-()\s]/g, ''),
    };
    const validated = membershipApplicationSchema.safeParse(data);
    if (!validated.success) {
      setError(validated.error.issues[0].message);
      return;
    }

    setLoading(true);
    try {
      const response = await createMembershipApplication(validated.data);
      if (response.success) setSuccess(true);
      else setError(response.error || 'Submission failed. Please try again.');
    } catch {
      setError('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (success) return <div className="glass-panel text-center" style={{ padding: '2rem' }}><div style={{ fontSize: '3rem' }}>🎵</div><h2 className="text-2xl font-bold" style={{ marginTop: '1rem', color: 'var(--success-color)' }}>Application received!</h2><p className="text-muted" style={{ marginTop: '0.75rem' }}>Thank you for applying. The club will review your membership application.</p><Button style={{ marginTop: '1.5rem' }} onClick={() => setSuccess(false)}>Submit another application</Button></div>;

  return <form onSubmit={handleSubmit} className="glass-panel flex-col gap-5" style={{ padding: '2rem' }}>
    {error && <p role="alert" style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(255, 71, 87, 0.1)', color: 'var(--error-color)' }}>⚠ {error}</p>}
    <Input label="Full Name" name="name" required placeholder="Jane Doe" />
    <Input label="Batch" name="batch" required placeholder="e.g. 2080" />
    <Input label="College Roll Number" name="collegeRollNumber" required placeholder="Your college roll number" />
    <div className="input-group"><label htmlFor="collegeMail">College Mail</label><input id="collegeMail" type="email" name="collegeMail" required className="input" placeholder="yourname@acem.edu.np" /></div>
    <Input label="Phone Number" name="phone" type="tel" required placeholder="98XXXXXXXX" />
    <Button type="submit" fullWidth disabled={loading}>{loading ? 'Submitting application...' : 'Submit membership application'}</Button>
  </form>;
}
