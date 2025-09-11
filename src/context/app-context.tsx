'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id'>) => Promise<Patient>;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STAGE_DURATION = 90;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setPatients(initialPatients);
      setLoading(false);
    }, 1000);
  }, []);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients => {
      // Create a deep copy of the patients array to ensure we don't mutate state directly
      const newPatients = JSON.parse(JSON.stringify(prevPatients));
      
      const patientToUpdate = newPatients.find((p: Patient) => p.id === patientId);
  
      if (newStatus === 'In-Progress') {
        // Find if any other patient has a stage in progress
        const otherPatientInProgress = newPatients.find(
          (p: Patient) => p.id !== patientId && p.stages.some(s => s.status === 'In-Progress')
        );
        // If so, set that stage to 'Pending'
        if (otherPatientInProgress) {
          const stageToReset = otherPatientInProgress.stages.find(
            (s: { status: string; }) => s.status === 'In-Progress'
          );
          if (stageToReset) {
            stageToReset.status = 'Pending';
          }
        }
      }
      
      if (patientToUpdate) {
        patientToUpdate.stages[stageIndex].status = newStatus;
      }
      
      return newPatients;
    });
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id'>) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Patient = {
      id: newId,
      ...patientData
    };
    setPatients(prevPatients => [...prevPatients, newPatient]);
    return newPatient;
  };

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient) return 0;

    const isPatientInProgress = currentPatient.stages.some(s => s.status === 'In-Progress');
    if (isPatientInProgress) return 0;

    const nextPendingStageIndexForCurrentPatient = currentPatient.stages.findIndex(s => s.status === 'Pending');
    if (nextPendingStageIndexForCurrentPatient === -1) return 0;

    const patientsInProgress = patients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    let waitTime = 0;
    // Add time for patients currently in progress
    waitTime += patientsInProgress.length * STAGE_DURATION;

    // Find patients ahead in the queue (lower ID) who are also waiting
    const waitingPatientsAhead = patients.filter(p => 
        p.id < patientId && 
        p.stages.some(s => s.status === 'Pending') &&
        !p.stages.some(s => s.status === 'In-Progress') &&
        !p.stages.every(s => s.status === 'Completed')
    );
    
    // Each waiting patient ahead contributes to the wait time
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
