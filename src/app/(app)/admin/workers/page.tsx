"use client";

import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { UserProfile } from '@/lib/types';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserPlus, HardHat, Loader2, Trash2 } from 'lucide-react';
import { AddWorkerDialog } from '@/components/admin/add-worker-dialog';

export default function AdminWorkersPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const workersQuery = useMemoFirebase(() => {
    if (!firestore || user?.role !== 'Admin') return null;
    return query(collection(firestore, 'users'), where('role', '==', 'Worker'));
  }, [firestore, user?.role]);

  const { data: workers, loading: workersLoading } = useCollection<UserProfile>(workersQuery);

  if (userLoading || workersLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (user?.role !== 'Admin') {
    return (
      <div className="flex h-96 items-center justify-center text-muted-foreground">
        Access Denied. Administrator role required.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Worker Management</h1>
          <p className="text-muted-foreground">Manage your garbage collection field staff.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" /> Add New Worker
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Active Staff List</CardTitle>
          <CardDescription>A complete list of registered garbage collectors.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Worker Name</TableHead>
                <TableHead>Worker ID</TableHead>
                <TableHead>Assigned Area</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workers?.map((worker) => (
                <TableRow key={worker.uid}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <HardHat className="h-4 w-4 text-primary" />
                    {worker.name}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{worker.workerIdNumber}</TableCell>
                  <TableCell>{worker.address || "Unassigned"}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">Active</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {workers?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No workers found. Click "Add New Worker" to register staff.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AddWorkerDialog open={isAddOpen} onOpenChange={setIsAddOpen} />
    </div>
  );
}
