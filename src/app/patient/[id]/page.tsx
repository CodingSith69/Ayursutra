'use client';

import { useParams } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import { PatientProgressTracker } from '@/components/patient-progress-tracker';
import { PatientQueue } from '@/components/patient-queue';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User, Calendar, Activity } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function PatientPage() {
  const params = useParams();
  const { patients, getPatientById, loading } = useAppContext();
  const patientId = Number(params.id);
  const patient = getPatientById(patientId);

  if (loading) {
    return (
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <Skeleton className="lg:col-span-2 h-[500px]" />
            <Skeleton className="h-[500px]" />
          </div>
        </div>
    );
  }

  if (!patient) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Patient not found</h1>
        <p className="text-muted-foreground">
          The patient you are looking for does not exist.
        </p>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-2 shadow-xl">
          <CardHeader className="text-center bg-muted/50 rounded-t-lg p-8">
            <Activity className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle className="text-3xl font-bold font-headline">Your Wellness Journey</CardTitle>
            <CardDescription className="text-lg">Real-time tracking of your Panchakarma therapy</CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 p-4 bg-background rounded-lg border">
                  <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary"/>
                      <span className="font-semibold">{patient.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                      <Calendar className="w-5 h-5"/>
                      <span>Start Date: {new Date(patient.therapyStartDate).toLocaleDateString()}</span>
                  </div>
              </div>
            <PatientProgressTracker stages={patient.stages} />
          </CardContent>
        </Card>
        
        <PatientQueue allPatients={patients} currentPatientId={patientId} />
      </div>
    </div>
  );
}
