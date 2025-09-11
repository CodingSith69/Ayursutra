'use client';

import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import { PractitionerPatientCard } from '@/components/practitioner-patient-card';
import { UserCheck, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function PractitionerPage() {
  const { patients, loading } = useAppContext();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-3 mb-8">
        <div className="flex items-center gap-3">
          <UserCheck className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline">
            Practitioner Dashboard
          </h1>
        </div>
        <Button asChild>
          <Link href="/practitioner/onboard">
            <UserPlus className="mr-2 h-5 w-5" />
            Onboard New Patient
          </Link>
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      ) : patients.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {patients.map(patient => (
            <PractitionerPatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <p>No patients found. Click "Onboard New Patient" to get started.</p>
        </div>
      )}
    </div>
  );
}
