import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CollectionRequest } from '@/lib/types';
import { MapPin, Trash2, User, Camera, XCircle } from 'lucide-react';
import { NotAvailableDialog } from './not-available-dialog';

export function TaskCard({ request }: { request: CollectionRequest }) {
  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="font-headline text-lg">
          {request.location.address}
        </CardTitle>
        <CardDescription>Request ID: {request.id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center gap-3">
          <User className="h-4 w-4 text-muted-foreground" />
          <span>{request.userName}</span>
        </div>
        <div className="flex items-center gap-3">
          <Trash2 className="h-4 w-4 text-muted-foreground" />
          <span>{request.wasteType}</span>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <Button variant="link" className="p-0 h-auto">
            View on Map
          </Button>
        </div>
      </CardContent>
      <Separator />
      <CardFooter className="p-4">
        <div className="grid w-full grid-cols-2 gap-3">
          <NotAvailableDialog>
            <Button variant="destructive" size="lg" className="text-base">
              <XCircle className="mr-2 h-5 w-5" />
              Not Available
            </Button>
          </NotAvailableDialog>
          <Button size="lg" className="text-base">
            <Camera className="mr-2 h-5 w-5" />
            Mark as Collected
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
