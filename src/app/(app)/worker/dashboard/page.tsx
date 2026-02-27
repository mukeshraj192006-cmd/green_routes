
"use client";

import { useState } from 'react';
import { WorkerTaskMap } from '@/components/worker/worker-task-map';
import { TaskListSimple } from '@/components/worker/task-list-simple';
import { TasksOverview } from '@/components/worker/tasks-overview';
import { mockRequests } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Map as MapIcon, List } from 'lucide-react';

export default function WorkerDashboardPage() {
  const [view, setView] = useState<'map' | 'list'>('map');

  const assignedTasks = mockRequests.filter(
    (r) => r.assignedWorkerId === 'worker-002' && (r.status === 'Assigned' || r.status === 'Pending')
  );

  const completedTasks = mockRequests.filter(
    (r) => r.assignedWorkerId === 'worker-002' && r.status === 'Collected'
  ).length;
  
  const totalTasks = assignedTasks.length + completedTasks;

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto pb-24 md:pb-6">
      <TasksOverview completed={completedTasks} total={totalTasks} />
      
      <div className="flex items-center justify-between px-2">
        <h2 className="font-headline text-xl font-bold">Today's Jobs</h2>
        <div className="flex bg-muted rounded-lg p-1">
          <button 
            onClick={() => setView('map')}
            className={`px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-all ${view === 'map' ? 'bg-background shadow-sm' : ''}`}
          >
            <MapIcon className="h-4 w-4" /> Map
          </button>
          <button 
            onClick={() => setView('list')}
            className={`px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-all ${view === 'list' ? 'bg-background shadow-sm' : ''}`}
          >
            <List className="h-4 w-4" /> List
          </button>
        </div>
      </div>

      <div className="mt-2 min-h-[60vh]">
        {view === 'map' ? (
          <WorkerTaskMap tasks={assignedTasks} />
        ) : (
          <TaskListSimple tasks={assignedTasks} />
        )}
      </div>
    </div>
  );
}
