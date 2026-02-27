
'use client';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';

function getPageTitle(pathname: string): string {
  if (pathname.includes('/admin')) return 'Admin Dashboard';
  if (pathname.includes('/worker')) return 'Worker Dashboard';
  if (pathname.includes('/user')) return 'User Dashboard';
  return 'Dashboard';
}

export function AppHeader() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="md:hidden">
        {/* On mobile, we keep the trigger for user/worker profile or secondary settings if needed, 
            but the primary nav is now at the bottom. For Admin, it's essential. */}
        <SidebarTrigger />
      </div>
      <h1 className="font-headline text-lg font-semibold md:text-2xl">
        {title}
      </h1>
      <div className="ml-auto">
        <UserNav />
      </div>
    </header>
  );
}
