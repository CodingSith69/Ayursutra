'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';
import type { PatientWithDetails, PractitionerCentre } from '@/lib/types';

interface AppContextType {
  patients: Patient[];
  practitionerCentres: PractitionerCentre[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: Omit<Patient, 'id' | 'practitioner' | 'stages'>) => Promise<Patient>;
  addPractitionerCentre: (centreData: Omit<PractitionerCentre, 'centreId'>) => Promise<PractitionerCentre>;
  getEstimatedWaitTime: (patientId: number) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STAGE_DURATION = 90;

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [practitionerCentres, setPractitionerCentres] = useState<PractitionerCentre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setPatients(initialPatients);
      setPractitionerCentres([]);
      setLoading(false);
    }, 500);
  }, []);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients => {
      const newPatients = JSON.parse(JSON.stringify(prevPatients));
      const patientToUpdate = newPatients.find((p: Patient) => p.id === patientId);
      if (patientToUpdate) {
        patientToUpdate.stages[stageIndex].status = newStatus;
      }
      return newPatients;
    });
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<PatientWithDetails, 'id'>) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Patient = {
      id: newId,
      name: patientData.fullName,
      practitioner: 'Default Practitioner',
      therapyStartDate: new Date().toISOString().split('T')[0],
      stages: [], // Initially no stages assigned
      // Spreading other details if needed, but the core Patient type is simpler
    };
    setPatients(prevPatients => [...prevPatients, newPatient]);
    return newPatient;
  };

  const addPractitionerCentre = async (centreData: Omit<PractitionerCentre, 'centreId'>) => {
    const newId = `C${(practitionerCentres.length + 1).toString().padStart(3, '0')}`;
    const newCentre: PractitionerCentre = {
      centreId: newId,
      ...centreData,
    };
    setPractitionerCentres(prevCentres => [...prevCentres, newCentre]);
    return newCentre;
  }

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient) return 0;

    const isPatientInProgress = currentPatient.stages.some(s => s.status === 'In-Progress');
    if (isPatientInProgress) return 0;

    const patientsInProgress = patients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    let waitTime = 0;
    waitTime += patientsInProgress.length * STAGE_DURATION;

    const waitingPatientsAhead = patients.filter(p => 
        p.id < patientId && 
        p.stages.some(s => s.status === 'Pending') &&
        !p.stages.some(s => s.status === 'In-Progress') &&
        !p.stages.every(s => s.status === 'Completed')
    );
    
    waitTime += waitingPatientsAhead.length * STAGE_DURATION;

    return waitTime;
  };


  return (
    <AppContext.Provider value={{ patients, practitionerCentres, loading, updatePatientStage, getPatientById, addPatient, addPractitionerCentre, getEstimatedWaitTime }}>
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
