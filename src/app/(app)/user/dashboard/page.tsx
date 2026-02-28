"use client";

import { useMemo } from 'react';
import { RequestStatusCard } from '@/components/user/request-status-card';
import { CollectionHistoryList } from '@/components/user/collection-history-list';
import { NewRequestDialog } from '@/components/user/new-request-dialog';
import { ComplaintDialog } from '@/components/user/complaint-dialog';
import { Button } from '@/components/ui/button';
import { Plus, Siren, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { CollectionRequest } from '@/lib/types';

export default function UserDashboardPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  // STRICT GUARD: Household Dashboard requires explicit 'Household' role.
  // The query MUST include 'householdId' filter to satisfy Security Rules for non-admins.
  const requestsQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid || user.role !== 'Household') return null;
    return query(
      collection(firestore, 'wasteRequests'),
      where('householdId', '==', user.uid),
      orderBy('requestedAt', 'desc'),
      limit(50)
    );
  }, [firestore, user?.uid, user?.role]);

  const { data: requests, loading: requestsLoading } = useCollection<CollectionRequest>(requestsQuery);

  const activeRequest = useMemo(() => {
    return requests?.find((r) => r.status === 'Assigned' || r.status === 'Pending');
  }, [requests]);

  if (userLoading || (requestsLoading && !requests)) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:gap-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">
            Namaste, {user?.displayName || 'User'}!
          </h1>
          <p className="text-muted-foreground mt-1">Here's your waste collection status.</p>
        </div>
        <div className="hidden md:block">
           <ComplaintDialog>
            <Button variant="outline" className="text-destructive border-destructive/20 hover:bg-destructive/10">
              <Siren className="mr-2 h-4 w-4" /> File Complaint
            </Button>
          </ComplaintDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {activeRequest ? (
            <RequestStatusCard request={activeRequest} />
          ) : (
            <Card className="border-2 border-dashed border-primary/20 bg-primary/5">
              <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Ready for a pickup?</CardTitle>
                <CardDescription>
                  Your street is currently being serviced. Request a pickup now.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <NewRequestDialog>
                  <Button size="lg" className="h-14 px-8 text-lg font-bold">
                    <Plus className="mr-2 h-6 w-6" />
                    NEW PICKUP REQUEST
                  </Button>
                </NewRequestDialog>
              </CardContent>
            </Card>
          )}

          <div className="md:hidden">
            <ComplaintDialog>
              <Button variant="outline" className="w-full text-destructive border-destructive/20 h-12">
                <Siren className="mr-2 h-4 w-4" /> Need Help? File a Complaint
              </Button>
            </ComplaintDialog>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <CollectionHistoryList requests={requests || []} />
        </div>
      </div>
      
      {!activeRequest && (
        <div className="fixed bottom-20 right-6 z-50 md:bottom-8">
          <NewRequestDialog>
            <Button size="icon" className="h-16 w-16 rounded-full shadow-2xl bg-primary hover:scale-110 transition-transform">
              <Plus className="h-8 w-8" />
              <span className="sr-only">New Collection Request</span>
            </Button>
          </NewRequestDialog>
        </div>
      )}
    </div>
  );
}