"use client";

import { useMemo } from 'react';
import { StatCard } from '@/components/admin/stat-card';
import { ComplaintsTable } from '@/components/admin/complaints-table';
import { WorkerMap } from '@/components/admin/worker-map';
import { PerformanceChart } from '@/components/admin/performance-chart';
import { RouteOptimizerCard } from '@/components/admin/route-optimizer-card';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, limit, orderBy } from 'firebase/firestore';
import { CollectionRequest, Complaint } from '@/lib/types';
import {
  Activity,
  CheckCircle2,
  ListTodo,
  Users,
  Loader2,
  ShieldAlert,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  // STRICT GUARD: Match TitleCase role and ensure user is fully loaded
  const isAdmin = useMemo(() => {
    if (userLoading || !user) return false;
    return user.role === 'Admin';
  }, [user, userLoading]);

  // These queries MUST NOT be created unless isAdmin is confirmed.
  // This prevents non-admin users from triggering root-level collection fetches.
  const requestsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'wasteRequests'), limit(100));
  }, [firestore, isAdmin]);

  const complaintsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'complaints'), orderBy('timestamp', 'desc'), limit(10));
  }, [firestore, isAdmin]);

  const usersQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'users'), limit(50));
  }, [firestore, isAdmin]);

  const { data: requests, loading: requestsLoading } = useCollection<CollectionRequest>(requestsQuery);
  const { data: complaints, loading: complaintsLoading } = useCollection<Complaint>(complaintsQuery);
  const { data: users, loading: usersLoading } = useCollection<any>(usersQuery);

  const workers = useMemo(() => users?.filter(u => u.role === 'Worker') || [], [users]);

  const stats = useMemo(() => {
    if (!requests) return { total: 0, completed: 0, pending: 0 };
    return {
      total: requests.length,
      completed: requests.filter(r => r.status === 'Collected').length,
      pending: requests.filter(r => r.status === 'Pending' || r.status === 'Assigned').length,
    };
  }, [requests]);

  if (userLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="flex flex-col h-96 items-center justify-center text-muted-foreground gap-4">
        <ShieldAlert className="h-12 w-12 text-destructive opacity-50" />
        <p className="text-xl font-headline font-bold">Access Denied</p>
        <p>Administrator role required to view this dashboard.</p>
        <p className="text-sm">You are logged in as: <strong>{user?.role || 'Guest'}</strong></p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Requests"
          value={stats.total.toString()}
          icon={ListTodo}
        />
        <StatCard
          title="Completed"
          value={stats.completed.toString()}
          icon={CheckCircle2}
          color="text-primary"
        />
        <StatCard
          title="Pending"
          value={stats.pending.toString()}
          icon={Activity}
          color="text-destructive"
        />
        <StatCard
          title="Workers Active"
          value={workers.length.toString()}
          icon={Users}
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-2">
           <WorkerMap workers={workers as any[]} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ComplaintsTable complaints={complaints || []} />
        </div>
        <div className="lg:col-span-2">
          <RouteOptimizerCard />
        </div>
      </div>
    </div>
  );
}