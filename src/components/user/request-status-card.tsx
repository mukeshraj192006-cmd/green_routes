import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CollectionRequest, RequestStatus } from '@/lib/types';
import { CheckCircle, Clock, Truck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';

const statusConfig = {
  Pending: {
    icon: Clock,
    color: 'border-destructive text-destructive',
    title: 'Request Pending',
    description: 'Your request is waiting for admin approval and assignment.',
  },
  Assigned: {
    icon: Truck,
    color: 'border-accent text-accent',
    title: 'Worker Assigned',
    description: 'A collection worker is on their way. ETA: 15 mins.',
  },
  Collected: {
    icon: CheckCircle,
    color: 'border-primary text-primary',
    title: 'Garbage Collected',
    description: 'Thank you for helping keep Madurai clean!',
  },
  Rejected: {
    icon: Clock,
    color: 'border-muted-foreground text-muted-foreground',
    title: 'Request Rejected',
    description: 'Your request could not be fulfilled at this time.',
  },
};

export function RequestStatusCard({ request }: { request: CollectionRequest }) {
  const currentStatusInfo = statusConfig[request.status];
  const statuses: RequestStatus[] = ['Pending', 'Assigned', 'Collected'];
  const currentStatusIndex = statuses.indexOf(request.status);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline">
              {currentStatusInfo.title}
            </CardTitle>
            <CardDescription>{currentStatusInfo.description}</CardDescription>
          </div>
          <currentStatusInfo.icon
            className={cn('h-10 w-10', currentStatusInfo.color)}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium">Request Details</p>
          <div className="flex justify-between rounded-lg border p-3 text-sm">
            <div>
              <p className="text-muted-foreground">Request ID</p>
              <p className="font-semibold">{request.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Waste Type</p>
              <p className="font-semibold">{request.wasteType}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Date</p>
              <p className="font-semibold">
                {format(parseISO(request.timestamp), 'MMM d, yyyy')}
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-medium">Live Status</p>
          <div className="flex justify-between">
            {statuses.map((status, index) => {
              const isActive = index <= currentStatusIndex;
              const isCurrent = index === currentStatusIndex;
              const isLast = index === statuses.length - 1;

              return (
                <div key={status} className="flex-1">
                  <div className="flex items-center">
                    <div
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full border-2',
                        isActive
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground/30',
                        isCurrent && 'animate-pulse'
                      )}
                    >
                      {isActive && (
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      )}
                    </div>
                    {!isLast && (
                      <div
                        className={cn(
                          'h-0.5 flex-1',
                          isActive && index < currentStatusIndex
                            ? 'bg-primary'
                            : 'bg-muted-foreground/30'
                        )}
                      />
                    )}
                  </div>
                  <p
                    className={cn(
                      'mt-2 text-xs',
                      isActive ? 'font-semibold' : 'text-muted-foreground'
                    )}
                  >
                    {status}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
