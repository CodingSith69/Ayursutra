'use client';

import { useAppContext } from '@/context/app-context';
import { PractitionerPatientCard } from '@/components/practitioner-patient-card';
import { UserCheck } from 'lucide-react';

export default function PractitionerPage() {
  const { patients } = useAppContext();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <UserCheck className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold font-headline">
          Practitioner Dashboard
        </h1>
      </div>

      {patients.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {patients.map(patient => (
            <PractitionerPatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <p>No patients found.</p>
        </div>
      )}
    </div>
  );
}
