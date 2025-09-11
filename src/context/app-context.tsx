'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';
import type { PanchakarmaCentre } from '@/lib/centres';

interface AppContextType {
  patients: Patient[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner'> & { centre?: PanchakarmaCentre }) => Promise<Patient>;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STAGE_DURATION = 90;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [loading, setLoading] = useState(false);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients =>
      prevPatients.map(p => {
        if (p.id === patientId) {
          // If setting a stage to 'In-Progress', reset any other 'In-Progress' stage in the system to 'Pending'
          if (newStatus === 'In-Progress') {
            prevPatients.forEach(patientToReset => {
              patientToReset.stages.forEach(stage => {
                if (stage.status === 'In-Progress') {
                  stage.status = 'Pending';
                }
              });
            });
          }
          const updatedStages = [...p.stages];
          updatedStages[stageIndex].status = newStatus;
          return { ...p, stages: updatedStages };
        }
        return p;
      })
    );
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id' | 'practitioner'> & { centre?: PanchakarmaCentre }) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Patient = {
      id: newId,
      practitioner: patientData.centre?.practitioners[0]?.name || 'N/A',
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
