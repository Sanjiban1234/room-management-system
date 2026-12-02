import type { ReactNode } from 'react';

export default function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return <div className="empty-state"><span aria-hidden="true">♫</span><h2>{title}</h2><p>{children}</p></div>;
}
