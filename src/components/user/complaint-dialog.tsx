"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Siren, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';

export function ComplaintDialog({ requestId, children }: { requestId?: string, children: React.ReactNode }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !user) return;
    setLoading(true);
    
    try {
      const now = new Date().toISOString();
      await addDoc(collection(firestore, 'complaints'), {
        userId: user.uid,
        requestId: requestId || 'general',
        subject: 'General Complaint',
        description,
        status: 'Open',
        raisedAt: now,
        createdAt: now,
        updatedAt: now,
      });

      toast({
        title: "Complaint Filed",
        description: "Our admin team will review this shortly.",
      });
      setDescription("");
      setOpen(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: error.message || "Could not file complaint. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline flex items-center gap-2">
            <Siren className="h-5 w-5 text-destructive" /> File a Complaint
          </DialogTitle>
          <DialogDescription>
            Tell us what went wrong. We'll fix it immediately.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="description">What's the issue?</Label>
            <Textarea
              id="description"
              placeholder="e.g. Garbage not picked up, worker misbehaved, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="min-h-[100px]"
            />
          </div>
          {requestId && (
            <p className="text-xs text-muted-foreground">
              Reference Request: <span className="font-mono">{requestId}</span>
            </p>
          )}
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" variant="destructive" disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : null}
              Submit Complaint
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
