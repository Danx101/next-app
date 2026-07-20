import { Suspense } from 'react';
import SideNav from '@/app/ui/dashboard/sidenav';
import LoginAnalytics from '@/app/ui/dashboard/login-analytics';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <Suspense fallback={null}>
        <LoginAnalytics />
      </Suspense>
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}