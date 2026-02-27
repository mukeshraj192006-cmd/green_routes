"use client"
import { useState } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Sparkles, Loader2 } from "lucide-react"
import { summarizeComplaints, AdminComplaintSummaryInput } from "@/ai/flows/admin-complaint-summary-flow"
import { Complaint } from "@/lib/types"

export function AiSummaryButton({ complaints }: { complaints: Complaint[] }) {
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSummarize = async () => {
    setLoading(true)
    setError(null)
    setSummary("")

    const aiInput: AdminComplaintSummaryInput = {
      complaints: complaints.map(c => ({
        id: c.id,
        userId: c.userId,
        description: c.description,
        timestamp: c.timestamp,
        // Mocking some required fields for the AI flow
        wasteType: 'Other',
        location: { latitude: 9.9, longitude: 78.1 },
        status: c.status
      }))
    }

    try {
      const result = await summarizeComplaints(aiInput)
      setSummary(result.summaryText)
    } catch (e) {
      setError("Failed to generate summary. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button onClick={handleSummarize} variant="outline" size="sm">
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          AI Summary
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="font-headline flex items-center gap-2">
             <Sparkles className="text-primary"/> AI Complaint Summary
          </AlertDialogTitle>
          <AlertDialogDescription>
            {loading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
            {error && <p className="text-destructive">{error}</p>}
            {summary && <p className="whitespace-pre-wrap">{summary}</p>}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
