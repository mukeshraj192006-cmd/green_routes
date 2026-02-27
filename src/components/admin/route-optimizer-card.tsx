"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rocket, Loader2, AlertTriangle, User, MapPin } from 'lucide-react';
import {
  adminOptimizedRoutes,
  AdminOptimizedRoutesInput,
  AdminOptimizedRoutesOutput,
} from '@/ai/flows/admin-optimized-routes-flow';
import { mockRequests, mockWorkers } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

type OptimizedAssignment = AdminOptimizedRoutesOutput['optimizedAssignments'][0];

export function RouteOptimizerCard() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizedAssignment[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleOptimize = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: AdminOptimizedRoutesInput = {
        pendingRequests: mockRequests
          .filter((r) => r.status === 'Pending')
          .map((r) => ({
            requestId: r.id,
            latitude: r.location.latitude,
            longitude: r.location.longitude,
            wasteType: r.wasteType,
          })),
        workerLocations: mockWorkers
          .filter((w) => w.attendance === 'Present')
          .map((w) => ({
            workerId: w.id,
            latitude: w.currentLocation.latitude,
            longitude: w.currentLocation.longitude,
          })),
      };
      const response = await adminOptimizedRoutes(input);
      setResult(response.optimizedAssignments);
    } catch (e) {
      setError('Failed to generate optimized routes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">AI Route Optimizer</CardTitle>
        <CardDescription>
          Generate efficient collection routes for available workers.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4">
        {!result && !loading && !error && (
            <div className="flex flex-col items-center text-center text-muted-foreground p-4">
                 <Rocket className="h-12 w-12 mb-2" />
                 <p>Click the button to generate optimized routes for today's pending requests.</p>
            </div>
        )}
        {loading && <Loader2 className="h-12 w-12 animate-spin text-primary" />}
        {error && (
          <div className="text-destructive text-center">
            <AlertTriangle className="mx-auto h-8 w-8" />
            <p className="mt-2">{error}</p>
          </div>
        )}
        {result && (
          <div className="w-full space-y-4">
            {result.map((assignment) => (
              <div key={assignment.workerId} className="rounded-md border p-4">
                <div className="flex items-center gap-2 font-semibold">
                  <User className="h-4 w-4" />
                  <span>Worker: {assignment.workerId}</span>
                </div>
                <Separator className="my-2" />
                <p className="text-sm text-muted-foreground">{assignment.suggestedRouteOverview}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                   {assignment.assignedRequestIds.map(id => (
                       <div key={id} className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs">
                          <MapPin className="h-3 w-3" />
                          {id}
                       </div>
                   ))}
                </div>
              </div>
            ))}
          </div>
        )}
        <Button onClick={handleOptimize} disabled={loading} className="w-full">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Rocket className="mr-2 h-4 w-4" />
          )}
          Generate Routes
        </Button>
      </CardContent>
    </Card>
  );
}
