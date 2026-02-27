import { RequestStatusCard } from '@/components/user/request-status-card';
import { CollectionHistoryList } from '@/components/user/collection-history-list';
import { NewRequestDialog } from '@/components/user/new-request-dialog';
import { mockRequests } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function UserDashboardPage() {
  const activeRequest =
    mockRequests.find((r) => r.status === 'Assigned') ||
    mockRequests.find((r) => r.status === 'Pending');

  return (
    <div className="grid gap-6 md:gap-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {activeRequest ? (
            <RequestStatusCard request={activeRequest} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">No Active Requests</CardTitle>
                <CardDescription>
                  Ready to schedule a pickup? Click the button to get started.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NewRequestDialog>
                  <Button>
                    <Plus className="mr-2" />
                    New Collection Request
                  </Button>
                </NewRequestDialog>
              </CardContent>
            </Card>
          )}
        </div>
        <div className="lg:col-span-1">
          <CollectionHistoryList requests={mockRequests} />
        </div>
      </div>
      {activeRequest && (
        <div className="fixed bottom-6 right-6 z-50">
          <NewRequestDialog>
            <Button size="icon" className="h-14 w-14 rounded-full shadow-lg">
              <Plus className="h-6 w-6" />
              <span className="sr-only">New Collection Request</span>
            </Button>
          </NewRequestDialog>
        </div>
      )}
    </div>
  );
}
