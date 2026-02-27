import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { Eye } from 'lucide-react';
import { Complaint } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { AiSummaryButton } from './ai-summary-button';

export function ComplaintsTable({ complaints }: { complaints: Complaint[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Recent Complaints</CardTitle>
          <CardDescription>
            Review and take action on user-reported issues.
          </CardDescription>
        </div>
        <AiSummaryButton complaints={complaints} />
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {complaints.map((complaint) => (
              <TableRow key={complaint.id}>
                <TableCell>{complaint.userName}</TableCell>
                <TableCell className="max-w-xs truncate">
                  {complaint.description}
                </TableCell>
                <TableCell>
                  {formatDistanceToNow(new Date(complaint.timestamp), {
                    addSuffix: true,
                  })}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      complaint.status === 'Pending'
                        ? 'destructive'
                        : 'secondary'
                    }
                  >
                    {complaint.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
