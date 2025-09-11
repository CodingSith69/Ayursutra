'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { initialPatients, Patient, TherapyStageStatus, TherapyStage, allStages } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => void;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner'>) => void;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STAGE_DURATION = 90;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial data loading
    setPatients(initialPatients.sort((a,b)=>a.id - b.id));
    setLoading(false);
  }, []);

  const updatePatientStage = (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients =>
      prevPatients.map(patient => {
        if (patient.id === patientId) {
          const updatedStages = [...patient.stages];
          const currentStage = updatedStages[stageIndex];
          
          if (currentStage) {
            if (newStatus === 'In-Progress') {
              // If another stage is already in progress for this patient, set it to pending.
              const currentlyInProgressIndex = updatedStages.findIndex(s => s.status === 'In-Progress');
              if (currentlyInProgressIndex > -1 && currentlyInProgressIndex !== stageIndex) {
                updatedStages[currentlyInProgressIndex].status = 'Pending';
              }
            }
            updatedStages[stageIndex] = { ...currentStage, status: newStatus };
          }
          return { ...patient, stages: updatedStages };
        }
        return patient;
      })
    );
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = (patientData: Omit<Patient, 'id' | 'practitioner'>) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Patient = {
      id: newId,
      practitioner: 'Dr. Vasant Lad',
      ...patientData,
    };
    setPatients(prevPatients => [...prevPatients, newPatient]);
  };

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient) return 0;

    const nextPendingStageIndex = currentPatient.stages.findIndex(
      (s) => s.status === 'Pending'
    );

    if (nextPendingStageIndex === -1) return 0;

    // Estimated time is based on all patients currently "In-Progress", not just this one
    const patientsInProgress = patients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    let waitTime = 0;
    // Add duration for patients currently in progress
    waitTime += patientsInProgress.length * STAGE_DURATION;

    // Add duration for patients ahead in the queue
    const waitingPatientsAhead = patients.filter(p => 
        p.id < patientId && 
        p.stages.some(s => s.status === 'Pending') &&
        !patientsInProgress.some(inProgressPatient => inProgressPatient.id === p.id)
    );
    
    // This is a simplification. A real-world scenario would be much more complex.
    // It assumes one pending stage per patient waiting ahead.
    waitTime += waitingPatientsAhead.length * STAGE_DURATION;

    return waitTime;
  };

  return (
    <AppContext.Provider value={{ patients, loading, updatePatientStage, getPatientById, addPatient, getEstimatedWaitTime }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
