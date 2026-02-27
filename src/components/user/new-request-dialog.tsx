'use client';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { MapPin, Trash2 } from 'lucide-react';
import type { WasteType } from '@/lib/types';

const wasteTypes: WasteType[] = [
  'Wet Waste',
  'Dry Waste',
  'Plastic',
  'Medical',
  'Other',
];

export function NewRequestDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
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
            <Select>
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
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit">Submit Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
