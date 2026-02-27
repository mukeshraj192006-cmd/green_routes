import { StatCard } from '@/components/admin/stat-card';
import { ComplaintsTable } from '@/components/admin/complaints-table';
import { WorkerMap } from '@/components/admin/worker-map';
import { PerformanceChart } from '@/components/admin/performance-chart';
import { RouteOptimizerCard } from '@/components/admin/route-optimizer-card';
import { mockRequests, mockComplaints, mockWorkers } from '@/lib/data';
import {
  Activity,
  CheckCircle2,
  ListTodo,
  Users,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const totalRequests = mockRequests.length;
  const completed = mockRequests.filter((r) => r.status === 'Collected').length;
  const pending = mockRequests.filter(
    (r) => r.status === 'Pending' || r.status === 'Assigned'
  ).length;
  const workerAttendance = mockWorkers.filter(
    (w) => w.attendance === 'Present'
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Requests Today"
          value={totalRequests.toString()}
          icon={ListTodo}
        />
        <StatCard
          title="Completed Collections"
          value={completed.toString()}
          icon={CheckCircle2}
          color="text-primary"
        />
        <StatCard
          title="Pending Requests"
          value={pending.toString()}
          icon={Activity}
          color="text-destructive"
        />
        <StatCard
          title="Worker Attendance"
          value={`${workerAttendance}/${mockWorkers.length}`}
          icon={Users}
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <PerformanceChart />
        </div>
        <div className="lg:col-span-2">
           <WorkerMap workers={mockWorkers} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ComplaintsTable complaints={mockComplaints} />
        </div>
        <div className="lg:col-span-2">
          <RouteOptimizerCard />
        </div>
      </div>
    </div>
  );
}
