import type { ReactNode } from 'react';
import PublicFooter from './PublicFooter';
import PublicHeader from './PublicHeader';

export default function PublicPageLayout({ children }: { children: ReactNode }) {
  return <div className="public-site"><PublicHeader /><main>{children}</main><PublicFooter /></div>;
}
