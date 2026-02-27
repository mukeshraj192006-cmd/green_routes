import { TaskCard } from '@/components/worker/task-card';
import { TasksOverview } from '@/components/worker/tasks-overview';
import { mockRequests } from '@/lib/data';

export default function WorkerDashboardPage() {
  const assignedTasks = mockRequests.filter(
    (r) => r.assignedWorkerId === 'worker-002' && (r.status === 'Assigned' || r.status === 'Pending')
  );

  const completedTasks = mockRequests.filter(
    (r) => r.assignedWorkerId === 'worker-002' && r.status === 'Collected'
  ).length;
  
  const totalTasks = assignedTasks.length + completedTasks;


  return (
    <div className="flex flex-col gap-6">
      <TasksOverview completed={completedTasks} total={totalTasks} />
      <div className="space-y-4">
        {assignedTasks.length > 0 ? (
          assignedTasks.map((task) => <TaskCard key={task.id} request={task} />)
        ) : (
          <div className="text-center text-muted-foreground py-16">
            <h3 className="text-xl font-semibold">All tasks completed!</h3>
            <p>Great job today. Enjoy your rest.</p>
          </div>
        )}
      </div>
    </div>
  );
}
