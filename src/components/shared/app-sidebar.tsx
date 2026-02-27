'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, type LucideIcon } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  ADMIN_NAV_ITEMS,
  USER_NAV_ITEMS,
  WORKER_NAV_ITEMS,
} from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '../theme-toggle';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function AppSidebar() {
  const pathname = usePathname();

  let navItems: NavItem[];
  let roleTitle: string;

  if (pathname.startsWith('/admin')) {
    navItems = ADMIN_NAV_ITEMS;
    roleTitle = 'Admin Portal';
  } else if (pathname.startsWith('/worker')) {
    navItems = WORKER_NAV_ITEMS;
    roleTitle = 'Worker Portal';
  } else {
    navItems = USER_NAV_ITEMS;
    roleTitle = 'Household Portal';
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Leaf className="size-8 text-primary" />
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold">
              Madurai GreenRoutes
            </h2>
            <p className="text-xs text-muted-foreground">{roleTitle}</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full"
                >
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <div className="flex w-full items-center justify-center p-2 group-data-[collapsible=icon]:hidden">
           <ThemeToggle />
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}
