import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UserProfile } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';

export function WorkerMap({ workers }: { workers: UserProfile[] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Live Worker Map</CardTitle>
        <CardDescription>
          Real-time location of active workers.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative h-48 w-full overflow-hidden rounded-lg">
          <Image
            src="https://picsum.photos/seed/map/600/400"
            alt="Map of Madurai"
            fill
            className="object-cover"
            data-ai-hint="city map"
          />
        </div>
        <div className="space-y-2">
          {workers.map((worker) => (
              <div
                key={worker.uid}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage
                      src={`https://picsum.photos/seed/${worker.uid}/40/40`}
                    />
                    <AvatarFallback>{worker.name?.charAt(0) || 'W'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{worker.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {worker.address || "Area Unassigned"}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-primary/30">
                  On Duty
                </Badge>
              </div>
            ))}
            {workers.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-4">No workers active</p>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
