import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface TasksOverviewProps {
    completed: number;
    total: number;
}

export function TasksOverview({ completed, total }: TasksOverviewProps) {
  const progressPercentage = total > 0 ? (completed / total) * 100 : 0;
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Daily Task Progress</CardTitle>
        <CardDescription>
          Your assigned collection tasks for today.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between text-sm mb-2">
            <p className="font-medium">Tasks Completed</p>
            <p className="text-muted-foreground">{completed} of {total}</p>
        </div>
        <Progress value={progressPercentage} />
      </CardContent>
    </Card>
  );
}
