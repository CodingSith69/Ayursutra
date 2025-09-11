'use client';

import type { Patient, TherapyStageStatus } from '@/lib/data';
import { useAppContext } from '@/context/app-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

type PractitionerPatientCardProps = {
  patient: Patient;
};

const statusColors: { [key in TherapyStageStatus]: string } = {
  'Pending': 'bg-gray-200 text-gray-800',
  'In-Progress': 'bg-blue-200 text-blue-800',
  'Completed': 'bg-primary/50 text-primary-foreground',
}

export function PractitionerPatientCard({
  patient,
}: PractitionerPatientCardProps) {
  const { updatePatientStage } = useAppContext();
  const { toast } = useToast();

  const handleStatusChange = (
    stageIndex: number,
    newStatus: TherapyStageStatus
  ) => {
    updatePatientStage(patient.id, stageIndex, newStatus);
    toast({
      title: 'Status Updated',
      description: `${patient.name}'s ${patient.stages[stageIndex].name} stage is now "${newStatus}".`,
    });
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center justify-between">
            <CardTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <User /> {patient.name}
            </CardTitle>
            <Link href={`/patient/${patient.id}`} passHref>
              <Button variant="ghost" size="sm">View Progress</Button>
            </Link>
        </div>
        <CardDescription className="flex items-center gap-2 pt-1">
          <Calendar className="w-4 h-4" /> Start Date: {new Date(patient.therapyStartDate).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {patient.stages.map((stage, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 p-3 rounded-lg bg-background"
            >
              <div className="flex items-center gap-3">
                <stage.icon className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">{stage.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
              </div>
              <div className="w-40">
                <Select
                  value={stage.status}
                  onValueChange={(value: TherapyStageStatus) =>
                    handleStatusChange(index, value)
                  }
                >
                  <SelectTrigger
                    className={cn(
                      'font-semibold transition-colors duration-200',
                      stage.status === 'Completed' && 'border-primary text-primary',
                      stage.status === 'In-Progress' && 'border-blue-500 text-blue-600',
                    )}
                  >
                    <SelectValue placeholder="Set status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="In-Progress">In-Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
import { Button } from './ui/button';
import Link from 'next/link';

