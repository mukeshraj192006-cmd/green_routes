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
  { href: '#', label: 'Collection History', icon: History },
  { href: '#', label: 'Profile & Settings', icon: Settings },
];

export const ADMIN_NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '#', label: 'Worker Management', icon: Users },
  { href: '#', label: 'Live Map', icon: Map },
  { href: '#', label: 'Task Assignment', icon: Truck },
  { href: '#', label: 'Complaints', icon: Siren },
  { href: '#', label: 'Reports', icon: FileText },
  { href: '#', label: 'Settings', icon: Settings },
];

export const WORKER_NAV_ITEMS = [
  { href: '/worker/dashboard', label: 'My Tasks', icon: ListTodo },
  { href: '#', label: 'My Route', icon: Rocket },
  { href: '#', label: 'My Profile', icon: User },
];
