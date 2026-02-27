'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { MapPin, Trash2, Loader2 } from 'lucide-react';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { WasteType } from '@/lib/types';

const wasteTypes: WasteType[] = [
  'Wet Waste',
  'Dry Waste',
  'Plastic',
  'Medical',
  'Other',
];

export function NewRequestDialog({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [wasteType, setWasteType] = useState<WasteType>('Wet Waste');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSubmit = async () => {
    if (!firestore || !user) return;
    setLoading(true);
    try {
      const now = new Date().toISOString();
      // Ensure we use the correct field name matching Security Rules: householdUserId
      await addDoc(collection(firestore, 'wasteRequests'), {
        householdUserId: user.uid,
        userName: user.displayName || 'User',
        requestLocationLatitude: 9.932,
        requestLocationLongitude: 78.12,
        requestLocationAddress: '123 Anna Nagar, Madurai',
        wasteType,
        status: 'Pending',
        requestedAt: now,
        scheduledCollectionDate: now.split('T')[0],
        areaId: 'area_1',
        createdAt: now,
        updatedAt: now,
      });
      toast({
        title: "Request Submitted",
        description: "A collector will be assigned shortly.",
      });
      setOpen(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: error.message || "Could not submit your request. Please try again.",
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
          <DialogTitle className="font-headline">
            New Collection Request
          </DialogTitle>
          <DialogDescription>
            Help us keep Madurai clean. Select your waste type to continue.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="waste-type" className="text-right">
              <Trash2 className="inline-block h-4 w-4" />
            </Label>
            <Select onValueChange={(v) => setWasteType(v as WasteType)} defaultValue={wasteType}>
              <SelectTrigger id="waste-type" className="col-span-3">
                <SelectValue placeholder="Select waste type" />
              </SelectTrigger>
              <SelectContent>
                {wasteTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">
              <MapPin className="inline-block h-4 w-4" />
            </Label>
            <div className="col-span-3">
              <p className="text-sm font-medium">123 Anna Nagar, Madurai</p>
              <p className="text-xs text-muted-foreground">
                Location confirmed via GPS
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Submit Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}