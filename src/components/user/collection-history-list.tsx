import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CollectionRequest, RequestStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';

const statusStyles: Record<RequestStatus, string> = {
  Collected: 'bg-primary/20 text-primary-foreground border-primary/30',
  Assigned: 'bg-accent/20 text-accent-foreground border-accent/30',
  Pending: 'bg-destructive/20 text-destructive-foreground border-destructive/30',
  Rejected: 'bg-muted-foreground/20 text-muted-foreground border-muted-foreground/30',
};

export function CollectionHistoryList({
  requests,
}: {
  requests: CollectionRequest[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Collection History</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4">
            {requests.map((request, index) => (
              <div key={request.id}>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">{request.wasteType}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(parseISO(request.timestamp), 'MMM d, yyyy')}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-semibold',
                      statusStyles[request.status]
                    )}
                  >
                    {request.status}
                  </Badge>
                </div>
                {index < requests.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
