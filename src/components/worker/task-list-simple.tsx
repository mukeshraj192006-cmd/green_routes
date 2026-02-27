
"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Info, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { TaskActionDialog } from './task-action-dialog';

export function TaskListSimple({ tasks }: { tasks: any[] }) {
  const [selectedTask, setSelectedTask] = useState<any | null>(null);

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <Card 
          key={task.id} 
          className="border-l-4 border-l-primary hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => setSelectedTask(task)}
        >
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 p-2 rounded-full mt-1">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{task.location.address}</h4>
                <p className="text-sm text-muted-foreground">{task.userName} • {task.wasteType}</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </CardContent>
        </Card>
      ))}

      {selectedTask && (
        <TaskActionDialog 
          task={selectedTask} 
          isOpen={!!selectedTask} 
          onClose={() => setSelectedTask(null)} 
        />
      )}
    </div>
  );
}
