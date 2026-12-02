import type { ReactNode } from 'react';

export default function ActivityCard({ icon, title, category, children }: { icon: ReactNode; title: string; category?: string; children: ReactNode }) {
  return (
    <article className="activity-card">
      <div className="activity-icon" aria-hidden="true">{icon}</div>
      {category && <p className="activity-category">{category}</p>}
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
