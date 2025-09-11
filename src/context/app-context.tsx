'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner'>) => Promise<void>;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STAGE_DURATION = 90;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [loading, setLoading] = useState(false);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients => {
        let allPatients = [...prevPatients];

        // If setting a stage to 'In-Progress', ensure no other stage is 'In-Progress'
        if (newStatus === 'In-Progress') {
            allPatients = allPatients.map(p => ({
                ...p,
                stages: p.stages.map(s => s.status === 'In-Progress' ? { ...s, status: 'Pending' } : s)
            }));
        }
        
        // Update the specific patient's stage
        return allPatients.map(p => {
            if (p.id === patientId) {
                const updatedStages = [...p.stages];
                if(updatedStages[stageIndex]) {
                  updatedStages[stageIndex].status = newStatus;
                }
                return { ...p, stages: updatedStages };
            }
            return p;
        });
    });
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id' | 'practitioner'>) => {
    setPatients(prevPatients => {
        const newId = prevPatients.length > 0 ? Math.max(...prevPatients.map(p => p.id)) + 1 : 1;
        const newPatient: Patient = {
            id: newId,
            practitioner: 'Dr. Vasant Lad',
            ...patientData
        };
        return [...prevPatients, newPatient];
    });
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
