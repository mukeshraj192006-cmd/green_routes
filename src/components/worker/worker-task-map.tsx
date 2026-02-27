
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, CheckCircle2, XCircle, Info } from 'lucide-react';
import { CollectionRequest } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { TaskActionDialog } from './task-action-dialog';

export function WorkerTaskMap({ tasks }: { tasks: any[] }) {
  const [selectedTask, setSelectedTask] = useState<any | null>(tasks[0] || null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="relative h-full flex flex-col gap-4">
      <Card className="overflow-hidden border-2 border-primary/20 relative h-[45vh]">
        <Image
          src="https://picsum.photos/seed/madurai-map/800/600"
          alt="Map of collection area"
          fill
          className="object-cover opacity-80"
          data-ai-hint="city map"
        />
        
        {/* Mock Map Markers */}
        {tasks.map((task, idx) => (
          <button
            key={task.id}
            onClick={() => setSelectedTask(task)}
            className={`absolute z-10 p-2 rounded-full shadow-lg transition-transform hover:scale-110 ${
              selectedTask?.id === task.id ? 'bg-primary scale-125 ring-4 ring-primary/30' : 'bg-destructive'
            }`}
            style={{ 
              top: `${20 + (idx * 15)}%`, 
              left: `${30 + (idx * 20)}%` 
            }}
          >
            <MapPin className="h-5 w-5 text-white" />
          </button>
        ))}
        
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur p-2 rounded-lg shadow-md border text-xs font-bold flex items-center gap-2">
           <Navigation className="h-4 w-4 text-primary animate-pulse" />
           FOLLOW GREEN LINE
        </div>
      </Card>

      {selectedTask ? (
        <Card className="border-t-4 border-primary shadow-xl">
          <CardContent className="p-4 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <Badge variant="outline" className="mb-2 bg-primary/10 text-primary border-primary/20">
                  NEXT STOP
                </Badge>
                <h3 className="text-xl font-bold leading-tight">{selectedTask.location.address}</h3>
                <p className="text-muted-foreground flex items-center gap-1 mt-1">
                  <Info className="h-4 w-4" /> {selectedTask.userName} • {selectedTask.wasteType}
                </p>
              </div>
              <Button variant="outline" size="icon" className="h-12 w-12 rounded-full border-2 border-primary">
                <Navigation className="h-6 w-6 text-primary" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={() => setIsDialogOpen(true)}
                className="h-14 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg"
              >
                <CheckCircle2 className="mr-2 h-6 w-6" />
                DONE
              </Button>
              <Button 
                onClick={() => setIsDialogOpen(true)}
                variant="destructive" 
                className="h-14 text-lg font-bold shadow-lg"
              >
                <XCircle className="mr-2 h-6 w-6" />
                PROBLEM
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 text-center bg-muted rounded-xl border-2 border-dashed">
          <CheckCircle2 className="h-12 w-12 text-primary mb-4 opacity-50" />
          <p className="font-bold text-lg">ALL DONE!</p>
          <p className="text-muted-foreground">No more collections left for today.</p>
        </div>
      )}

      {selectedTask && (
        <TaskActionDialog 
          task={selectedTask} 
          isOpen={isDialogOpen} 
          onClose={() => setIsDialogOpen(false)} 
        />
      )}
    </div>
  );
}
