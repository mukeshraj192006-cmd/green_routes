
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  ADMIN_NAV_ITEMS,
  USER_NAV_ITEMS,
  WORKER_NAV_ITEMS,
} from '@/lib/constants';
import { Menu } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

export function BottomNav() {
  const pathname = usePathname();
  const { toggleSidebar } = useSidebar();

  let navItems: any[];
  if (pathname.startsWith('/admin')) {
    // For admin, we show the first 3 primary items + a menu trigger
    navItems = ADMIN_NAV_ITEMS.slice(0, 3);
  } else if (pathname.startsWith('/worker')) {
    navItems = WORKER_NAV_ITEMS;
  } else {
    navItems = USER_NAV_ITEMS;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center border-t bg-background/95 px-4 pb-safe backdrop-blur-md md:hidden">
      <div className="flex w-full items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        
        {/* Only show "More" button for Admin since they have many items */}
        {pathname.startsWith('/admin') && (
          <button
            onClick={toggleSidebar}
            className="flex flex-col items-center gap-1 text-muted-foreground transition-colors"
          >
            <Menu className="h-5 w-5" />
            <span className="text-[10px] font-medium">More</span>
          </button>
        )}
      </div>
    </nav>
  );
}
