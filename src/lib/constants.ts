import {
  LayoutDashboard,
  History,
  Settings,
  Users,
  Map,
  Truck,
  Siren,
  FileText,
  Rocket,
  ListTodo,
  User,
} from 'lucide-react';

export const USER_NAV_ITEMS = [
  { href: '/user/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/user/history', label: 'Collection History', icon: History },
  { href: '/user/settings', label: 'Profile & Settings', icon: Settings },
];

export const ADMIN_NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/workers', label: 'Worker Management', icon: Users },
  { href: '/admin/map', label: 'Live Map', icon: Map },
  { href: '/admin/tasks', label: 'Task Assignment', icon: Truck },
  { href: '/admin/complaints', label: 'Complaints', icon: Siren },
  { href: '/admin/reports', label: 'Reports', icon: FileText },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];

export const WORKER_NAV_ITEMS = [
  { href: '/worker/dashboard', label: 'My Tasks', icon: ListTodo },
  { href: '/worker/route', label: 'My Route', icon: Rocket },
  { href: '/worker/profile', label: 'My Profile', icon: User },
];
