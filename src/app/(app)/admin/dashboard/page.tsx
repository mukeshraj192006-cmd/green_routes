"use client";

import { useMemo } from 'react';
import { StatCard } from '@/components/admin/stat-card';
import { ComplaintsTable } from '@/components/admin/complaints-table';
import { WorkerMap } from '@/components/admin/worker-map';
import { PerformanceChart } from '@/components/admin/performance-chart';
import { RouteOptimizerCard } from '@/components/admin/route-optimizer-card';
import { useUser } from '@/firebase';
import { mockRequests, mockComplaints, mockWorkers } from '@/lib/data';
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

  const stats = useMemo(() => {
    return {
      total: mockRequests.length,
      completed: mockRequests.filter(r => r.status === 'Collected').length,
      pending: mockRequests.filter(r => r.status === 'Pending' || r.status === 'Assigned').length,
    };
  }, []);

  if (userLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  // Simplified role check for UI testing
  const isAdmin = user?.role === 'Admin';

  if (!isAdmin) {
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
          value={mockWorkers.length.toString()}
          icon={Users}
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-2">
           <WorkerMap workers={mockWorkers as any[]} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ComplaintsTable complaints={mockComplaints || []} />
        </div>
        <div className="lg:col-span-2">
          <RouteOptimizerCard />
        </div>
      </div>
    </div>
  );
}