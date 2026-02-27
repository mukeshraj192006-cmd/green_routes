'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating an AI-powered summary of pending complaints for administrators.
 *
 * - summarizeComplaints - A function that initiates the complaint summary process.
 * - AdminComplaintSummaryInput - The input type for the summarizeComplaints function.
 * - AdminComplaintSummaryOutput - The return type for the summarizeComplaints function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const ComplaintSchema = z.object({
  id: z.string().describe('The unique identifier for the complaint.'),
  userId: z.string().describe('The ID of the user who filed the complaint.'),
  description: z.string().describe('The detailed description of the complaint.'),
  timestamp: z.string().describe('The ISO string timestamp when the complaint was filed.'),
  wasteType: z.enum(['Wet Waste', 'Dry Waste', 'Plastic', 'Medical', 'Other']).describe('The type of waste related to the complaint.'),
  location: z.object({
    latitude: z.number().describe('Latitude of the complaint location.'),
    longitude: z.number().describe('Longitude of the complaint location.'),
  }).describe('Geographical coordinates of the complaint.'),
  status: z.string().describe('The current status of the complaint (e.g., "pending", "resolved").'),
});

const AdminComplaintSummaryInputSchema = z.object({
  complaints: z.array(ComplaintSchema).describe('An array of pending complaint objects.'),
});
export type AdminComplaintSummaryInput = z.infer<typeof AdminComplaintSummaryInputSchema>;

// Output Schema
const AdminComplaintSummaryOutputSchema = z.object({
  summaryText: z.string().describe('An AI-generated summary of pending complaints, highlighting recurring issues and urgent cases.'),
});
export type AdminComplaintSummaryOutput = z.infer<typeof AdminComplaintSummaryOutputSchema>;

// Wrapper function to call the flow
export async function summarizeComplaints(input: AdminComplaintSummaryInput): Promise<AdminComplaintSummaryOutput> {
  return adminComplaintSummaryFlow(input);
}

// Genkit Prompt Definition
const prompt = ai.definePrompt({
  name: 'adminComplaintSummaryPrompt',
  input: { schema: AdminComplaintSummaryInputSchema },
  output: { schema: AdminComplaintSummaryOutputSchema },
  prompt: `You are an AI assistant for the Madurai GreenRoutes smart waste management system, tasked with summarizing daily pending complaints for an admin.
Your goal is to provide a concise summary that helps the admin quickly prioritize and take action.

Analyze the following list of pending complaints:

{{#if complaints}}
Complaints:
{{#each complaints}}
- Complaint ID: {{{id}}}
  User ID: {{{userId}}}
  Waste Type: {{{wasteType}}}
  Description: {{{description}}}
  Timestamp: {{{timestamp}}}
  Location (Lat, Lng): {{{location.latitude}}}, {{{location.longitude}}}
{{/each}}
{{else}}
No pending complaints to summarize.
{{/if}}

Based on the complaints provided, generate a summary that includes:
1.  An overview of the total number of pending complaints.
2.  Identification of any recurring issues (e.g., same waste type issues, specific locations with multiple complaints, frequent "worker didn't arrive" issues if descriptions allow).
3.  Highlight any urgent cases that require immediate attention, with a brief justification.
4.  Provide actionable insights or recommendations if possible.

Format your response as a clear, easy-to-read text summary.`,
});

// Genkit Flow Definition
const adminComplaintSummaryFlow = ai.defineFlow(
  {
    name: 'adminComplaintSummaryFlow',
    inputSchema: AdminComplaintSummaryInputSchema,
    outputSchema: AdminComplaintSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
