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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Camera, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { doc, updateDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export function TaskActionDialog({ task, isOpen, onClose }: { task: any, isOpen: boolean, onClose: () => void }) {
  const [step, setStep] = useState<'options' | 'collecting' | 'problems'>('options');
  const [loading, setLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('not-available');
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleFinish = async (type: string) => {
    if (!firestore) return;
    setLoading(true);
    
    try {
      const taskRef = doc(firestore, 'wasteRequests', task.id);
      const now = new Date().toISOString();
      if (type === 'success') {
        await updateDoc(taskRef, {
          status: 'Collected',
          collectedAt: now,
          updatedAt: now,
        });
        toast({
          title: "Job Finished!",
          description: "Moving to next stop.",
        });
      } else {
        await updateDoc(taskRef, {
          status: 'Rejected',
          rejectionReason,
          updatedAt: now,
        });
        toast({
          title: "Report Filed",
          description: "Problem has been reported to office.",
        });
      }
      onClose();
      setStep('options');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message || "Could not update task status.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-6">
        {step === 'options' && (
          <div className="space-y-6 text-center">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">What happened at {task.userName || 'this location'}?</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <Button 
                size="lg" 
                className="h-20 text-xl font-bold bg-primary"
                onClick={() => setStep('collecting')}
              >
                <CheckCircle2 className="mr-3 h-8 w-8" />
                GARBAGE COLLECTED
              </Button>
              <Button 
                size="lg" 
                variant="destructive" 
                className="h-20 text-xl font-bold"
                onClick={() => setStep('problems')}
              >
                <AlertTriangle className="mr-3 h-8 w-8" />
                COULD NOT COLLECT
              </Button>
            </div>
          </div>
        )}

        {step === 'collecting' && (
          <div className="space-y-6">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Great Job!</DialogTitle>
              <DialogDescription>Please take a quick photo for proof.</DialogDescription>
            </DialogHeader>
            <div className="aspect-video bg-muted rounded-xl flex items-center justify-center border-2 border-dashed">
              <Camera className="h-12 w-12 text-muted-foreground" />
            </div>
            <Button className="w-full h-14 text-lg font-bold" onClick={() => handleFinish('success')} disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-6 w-6" /> : "FINISH COLLECTION"}
            </Button>
            <Button variant="ghost" className="w-full" onClick={() => setStep('options')}>Go Back</Button>
          </div>
        )}

        {step === 'problems' && (
          <div className="space-y-6">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Why not collected?</DialogTitle>
            </DialogHeader>
            <RadioGroup defaultValue="not-available" onValueChange={setRejectionReason} className="space-y-4">
              <div className="flex items-center space-x-3 p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="not-available" id="r1" className="h-6 w-6" />
                <Label htmlFor="r1" className="text-lg font-medium cursor-pointer flex-1">User not available / House locked</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="no-waste" id="r2" className="h-6 w-6" />
                <Label htmlFor="r2" className="text-lg font-medium cursor-pointer flex-1">Waste not kept outside</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="blocked" id="r3" className="h-6 w-6" />
                <Label htmlFor="r3" className="text-lg font-medium cursor-pointer flex-1">Road blocked / No access</Label>
              </div>
              <div className="flex items-center space-x-3 p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="other" id="r4" className="h-6 w-6" />
                <Label htmlFor="r4" className="text-lg font-medium cursor-pointer flex-1">Other reason</Label>
              </div>
            </RadioGroup>
            <Button variant="destructive" className="w-full h-14 text-lg font-bold" onClick={() => handleFinish('problem')} disabled={loading}>
              {loading ? <Loader2 className="animate-spin h-6 w-6" /> : "SEND REPORT"}
            </Button>
            <Button variant="ghost" className="w-full" onClick={() => setStep('options')}>Go Back</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
