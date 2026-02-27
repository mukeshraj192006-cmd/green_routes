"use client";

import { useMemo } from 'react';
import { StatCard } from '@/components/admin/stat-card';
import { ComplaintsTable } from '@/components/admin/complaints-table';
import { WorkerMap } from '@/components/admin/worker-map';
import { PerformanceChart } from '@/components/admin/performance-chart';
import { RouteOptimizerCard } from '@/components/admin/route-optimizer-card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { CollectionRequest, Complaint } from '@/lib/types';
import {
  Activity,
  CheckCircle2,
  ListTodo,
  Users,
  Loader2,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const firestore = useFirestore();

  const requestsQuery = useMemoFirebase(() => collection(firestore, 'wasteRequests'), [firestore]);
  const complaintsQuery = useMemoFirebase(() => query(collection(firestore, 'complaints'), orderBy('raisedAt', 'desc'), limit(10)), [firestore]);
  const workersQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);

  const { data: requests, loading: requestsLoading } = useCollection<CollectionRequest>(requestsQuery);
  const { data: complaints, loading: complaintsLoading } = useCollection<Complaint>(complaintsQuery);
  const { data: users, loading: usersLoading } = useCollection<any>(workersQuery);

  const workers = useMemo(() => users?.filter(u => u.role === 'Worker' || u.role === 'worker') || [], [users]);

  const stats = useMemo(() => {
    if (!requests) return { total: 0, completed: 0, pending: 0 };
    return {
      total: requests.length,
      completed: requests.filter(r => r.status === 'Collected').length,
      pending: requests.filter(r => r.status === 'Pending' || r.status === 'Assigned').length,
    };
  }, [requests]);

  if (requestsLoading || complaintsLoading || usersLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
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
