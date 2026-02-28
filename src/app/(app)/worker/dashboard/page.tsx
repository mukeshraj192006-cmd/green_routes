"use client";

import { useState, useMemo } from 'react';
import { WorkerTaskMap } from '@/components/worker/worker-task-map';
import { TaskListSimple } from '@/components/worker/task-list-simple';
import { TasksOverview } from '@/components/worker/tasks-overview';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { CollectionRequest } from '@/lib/types';
import { Map as MapIcon, List, Loader2, ShieldAlert } from 'lucide-react';

export default function WorkerDashboardPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();
  const [view, setView] = useState<'map' | 'list'>('map');

  // STRICT GUARD: Match security rules by filtering by assignedCollectorId
  const tasksQuery = useMemoFirebase(() => {
    if (!firestore || !user || user.role !== 'Worker') return null;
    return query(
      collection(firestore, 'wasteRequests'),
      where('assignedCollectorId', '==', user.uid),
      orderBy('requestedAt', 'desc'),
      limit(50)
    );
  }, [firestore, user?.uid, user?.role]);

  const { data: requests, loading: tasksLoading } = useCollection<CollectionRequest>(tasksQuery);

  const assignedTasks = useMemo(() => {
    return requests?.filter((r) => r.status === 'Assigned' || r.status === 'Pending') || [];
  }, [requests]);

  const completedTasksCount = useMemo(() => {
    return requests?.filter((r) => r.status === 'Collected').length || 0;
  }, [requests]);
  
  const totalTasksCount = (requests?.length || 0);

  if (userLoading || (tasksLoading && !requests)) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || user.role !== 'Worker') {
    return (
      <div className="flex flex-col h-96 items-center justify-center text-muted-foreground gap-4">
        <ShieldAlert className="h-12 w-12 text-destructive opacity-50" />
        <p className="text-xl font-headline font-bold">Access Denied</p>
        <p>Worker role required to view this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto pb-24 md:pb-6">
      <TasksOverview completed={completedTasksCount} total={totalTasksCount} />
      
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
        {tasksLoading && !requests ? (
           <div className="flex h-48 items-center justify-center">
             <Loader2 className="h-8 w-8 animate-spin text-primary" />
           </div>
        ) : view === 'map' ? (
          <WorkerTaskMap tasks={assignedTasks} />
        ) : (
          <TaskListSimple tasks={assignedTasks} />
        )}
      </div>
    </div>
  );
}