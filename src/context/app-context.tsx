'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus, TherapyStage } from '@/lib/data';

interface AppContextType {
  patients: Patient[];
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => void;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner'>) => void;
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

  return (
    <AppContext.Provider value={{ patients, updatePatientStage, getPatientById, addPatient }}>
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
