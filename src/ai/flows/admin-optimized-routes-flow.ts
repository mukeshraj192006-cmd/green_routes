'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating optimized garbage collection routes for administrators.
 *
 * - adminOptimizedRoutes - A function that suggests optimized collection routes for garbage collectors.
 * - AdminOptimizedRoutesInput - The input type for the adminOptimizedRoutes function.
 * - AdminOptimizedRoutesOutput - The return type for the adminOptimizedRoutes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const RequestLocationSchema = z.object({
  requestId: z.string().describe('The unique identifier for the collection request.'),
  latitude: z.number().describe('The latitude of the collection request location.'),
  longitude: z.number().describe('The longitude of the collection request location.'),
  wasteType: z.string().describe('The type of waste to be collected (e.g., Wet, Dry, Plastic, Medical).'),
});

const WorkerLocationSchema = z.object({
  workerId: z.string().describe('The unique identifier for the garbage collector.'),
  latitude: z.number().describe('The current latitude of the garbage collector.'),
  longitude: z.number().describe('The current longitude of the garbage collector.'),
});

const AdminOptimizedRoutesInputSchema = z.object({
  pendingRequests: z.array(RequestLocationSchema).describe('A list of pending garbage collection requests with their locations and waste types.'),
  workerLocations: z.array(WorkerLocationSchema).describe('A list of available garbage collectors with their current locations.'),
});
export type AdminOptimizedRoutesInput = z.infer<typeof AdminOptimizedRoutesInputSchema>;

// Output Schema
const OptimizedWorkerAssignmentSchema = z.object({
  workerId: z.string().describe('The unique identifier of the worker assigned to these requests.'),
  assignedRequestIds: z.array(z.string()).describe('An array of request IDs assigned to this worker.'),
  suggestedRouteOverview: z.string().describe('A high-level textual description of the suggested route for this worker, focusing on the order of collection and general direction.'),
});

const AdminOptimizedRoutesOutputSchema = z.object({
  optimizedAssignments: z.array(OptimizedWorkerAssignmentSchema).describe('An array of optimized assignments, each detailing a worker, their assigned requests, and a suggested route overview.'),
});
export type AdminOptimizedRoutesOutput = z.infer<typeof AdminOptimizedRoutesOutputSchema>;

export async function adminOptimizedRoutes(input: AdminOptimizedRoutesInput): Promise<AdminOptimizedRoutesOutput> {
  return adminOptimizedRoutesFlow(input);
}

const optimizeRoutesPrompt = ai.definePrompt({
  name: 'optimizeRoutesPrompt',
  input: { schema: AdminOptimizedRoutesInputSchema },
  output: { schema: AdminOptimizedRoutesOutputSchema },
  prompt: `You are an AI assistant tasked with optimizing garbage collection routes for Madurai GreenRoutes.
Your goal is to efficiently assign pending garbage collection requests to available garbage collectors and suggest high-level routes for them.

Consider the current locations of the workers and the locations of the pending requests.
Aim to minimize travel distance and time for workers.
Each request must be assigned to exactly one worker.
Ensure all pending requests are covered.

Pending Requests:
{{#each pendingRequests}}
- Request ID: {{{requestId}}}, Location: (Lat: {{{latitude}}}, Lng: {{{longitude}}}), Waste Type: {{{wasteType}}}
{{/each}}

Available Workers:
{{#each workerLocations}}
- Worker ID: {{{workerId}}}, Current Location: (Lat: {{{latitude}}}, Lng: {{{longitude}}})
{{/each}}

Based on the above information, generate optimized assignments for each worker and suggest a route overview for them.
Prioritize grouping nearby requests for a single worker.
`
});

const adminOptimizedRoutesFlow = ai.defineFlow(
  {
    name: 'adminOptimizedRoutesFlow',
    inputSchema: AdminOptimizedRoutesInputSchema,
    outputSchema: AdminOptimizedRoutesOutputSchema,
  },
  async (input) => {
    const { output } = await optimizeRoutesPrompt(input);
    return output!;
  }
);