'use client';

import { useParams } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import { PatientProgressTracker } from '@/components/patient-progress-tracker';
import { PatientQueue } from '@/components/patient-queue';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { User, Calendar, Activity, Sparkles, MapPin, Building } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { allStages } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import React from 'react';


function PatientDashboardSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-2">
          <CardHeader className="text-center p-8">
            <Skeleton className="h-12 w-12 rounded-full mx-auto mb-4" />
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-6 w-1/2 mx-auto mt-2" />
          </CardHeader>
          <CardContent className="p-6 md:p-10">
            <Skeleton className="h-16 w-full mb-8" />
            <div className="space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-start gap-6">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="pt-1.5 flex-grow">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-2/3 mt-2" />
                    <Skeleton className="h-4 w-1/4 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-3/4 mt-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CentreAllocation({ patientId }: { patientId: number }) {
  const { toast } = useToast();
  const { practitionerCentres, assignCentreToPatient } = useAppContext();
  const [selectedTherapies, setSelectedTherapies] = React.useState<string[]>([]);

  const handleTherapySelection = (therapyName: string) => {
    setSelectedTherapies(prev => 
      prev.includes(therapyName)
        ? prev.filter(t => t !== therapyName)
        : [...prev, therapyName]
    );
  };

  const handleAllocateCentre = () => {
    // For now, randomly allocate a centre from East Delhi
    const eastDelhiCentres = practitionerCentres.filter(c => c.city === 'Delhi' && c.address.includes('East Delhi'));
    if (eastDelhiCentres.length === 0) {
        toast({ variant: 'destructive', title: 'Allocation Failed', description: 'No centers available in East Delhi.' });
        return;
    }
    const randomCentre = eastDelhiCentres[Math.floor(Math.random() * eastDelhiCentres.length)];
    
    assignCentreToPatient(patientId, randomCentre.centreId);

    toast({
        title: 'Centre Allocated!',
        description: `You have been assigned to ${randomCentre.centreName}.`,
    });
  };

  return (
     <Card className="shadow-xl mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 font-headline text-2xl">
            <Sparkles className="text-primary" />
            Find Your Therapy Centre
          </CardTitle>
          <CardDescription>Select the therapies you are interested in and let AyurAI find the best centre for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {allStages.map(stage => (
              <div key={stage.name} className="flex items-center space-x-2">
                <Checkbox 
                  id={stage.name} 
                  onCheckedChange={() => handleTherapySelection(stage.name)}
                  checked={selectedTherapies.includes(stage.name)}
                />
                <Label htmlFor={stage.name} className="font-normal text-sm cursor-pointer">{stage.name}</Label>
              </div>
            ))}
          </div>
          <Button onClick={handleAllocateCentre} className="w-full" size="lg" disabled={selectedTherapies.length === 0}>
            <Sparkles className="mr-2 h-5 w-5" />
            AyurAI Smart Medical Centre Allocation
          </Button>
        </CardContent>
      </Card>
  )
}

export default function PatientPage() {
  const params = useParams();
  const { patients, getPatientById, loading, practitionerCentres } = useAppContext();
  const patientId = Number(params.id);
  const patient = getPatientById(patientId);
  const assignedCentre = patient?.centreId ? practitionerCentres.find(c => c.centreId === patient.centreId) : null;

  if (loading) {
    return <PatientDashboardSkeleton />;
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
      {patient.centreId && assignedCentre ? (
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
                   <div className="mb-8 p-4 border rounded-lg">
                      <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Building className="text-primary"/>Assigned Centre</h3>
                      <p className="font-bold text-xl">{assignedCentre.centreName}</p>
                      <p className="text-muted-foreground flex items-center gap-2"><MapPin className="w-4 h-4"/>{assignedCentre.address}</p>
                   </div>
                <PatientProgressTracker stages={patient.stages} />
              </CardContent>
            </Card>
            <PatientQueue allPatients={patients} currentPatientId={patientId} />
          </div>
      ) : (
        <CentreAllocation patientId={patientId}/>
      )}
    </div>
  );
}
