"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, HardHat } from 'lucide-react';

interface AddWorkerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddWorkerDialog({ open, onOpenChange }: AddWorkerDialogProps) {
  const [loading, setLoading] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = formData.get("name") as string;
    const workerId = formData.get("workerId") as string;
    const area = formData.get("area") as string;

    try {
      // Use workerId as the document ID for uniqueness and easy lookup
      const workerRef = doc(firestore, "users", `worker_${workerId}`);
      await setDoc(workerRef, {
        uid: `worker_${workerId}`,
        name,
        workerIdNumber: workerId,
        address: area, // Store assigned area in address field for consistency
        role: "Worker",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true
      });

      toast({ title: "Worker added successfully!" });
      onOpenChange(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error adding worker",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <HardHat className="h-5 w-5 text-primary" /> Register Field Worker
          </DialogTitle>
          <DialogDescription>
            Create a profile for a garbage collector. They will log in using this ID.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="worker-name">Worker Full Name</Label>
            <Input id="worker-name" name="name" placeholder="Karthik Raja" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="worker-id">Worker ID Number (e.g. MG-1234)</Label>
            <Input id="worker-id" name="workerId" placeholder="MG-001" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="worker-area">Assigned Area</Label>
            <Input id="worker-area" name="area" placeholder="Anna Nagar, Area A" required />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Worker
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
