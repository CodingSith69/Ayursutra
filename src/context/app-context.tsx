'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => void;
  getPatientById: (id: number) => Patient | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  const updatePatientStage = (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(currentPatients =>
      currentPatients.map(patient => {
        if (patient.id === patientId) {
          const updatedStages = [...patient.stages];
          const currentStage = updatedStages[stageIndex];
          
          if (currentStage) {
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

  return (
    <AppContext.Provider value={{ patients, updatePatientStage, getPatientById }}>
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
