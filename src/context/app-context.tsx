'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus, TherapyStage } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => void;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner'>) => void;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Average time in minutes for each therapy stage
const STAGE_DURATION = 90; 

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  const updatePatientStage = (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(currentPatients =>
      currentPatients.map(patient => {
        if (patient.id === patientId) {
          const updatedStages = [...patient.stages];
          const currentStage = updatedStages[stageIndex];
          
          if (currentStage) {
            // Logic to ensure only one stage is 'In-Progress' at a time for a patient
            if (newStatus === 'In-Progress') {
              for (let i = 0; i < updatedStages.length; i++) {
                if (updatedStages[i].status === 'In-Progress') {
                  updatedStages[i].status = 'Pending';
                }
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
    setPatients(currentPatients => {
      const newId = currentPatients.length > 0 ? Math.max(...currentPatients.map(p => p.id)) + 1 : 1;
      const newPatient: Patient = {
        id: newId,
        practitioner: 'Dr. Vasant Lad', // Default practitioner
        ...patientData,
      };
      return [...currentPatients, newPatient];
    });
  };

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient) return 0;

    const nextPendingStageIndex = currentPatient.stages.findIndex(
      (s) => s.status === 'Pending'
    );

    if (nextPendingStageIndex === -1) return 0; // No pending stages

    const patientsInProgress = patients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    // Simple estimation: number of patients in progress * average stage duration
    return patientsInProgress.length * STAGE_DURATION;
  };

  return (
    <AppContext.Provider value={{ patients, updatePatientStage, getPatientById, addPatient, getEstimatedWaitTime }}>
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
