'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus, allStages, TherapyStage } from '@/lib/data';
import type { PatientWithDetails, PractitionerCentre } from '@/lib/types';

type OnboardPatientData = {
  name: string;
  therapyStartDate: string;
  stages: TherapyStage[];
}

interface AppContextType {
  patients: Patient[];
  practitionerCentres: PractitionerCentre[];
  loading: boolean;
  updatePatientStage: (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: PatientWithDetails) => Promise<Patient>;
  onboardPatient: (patientData: OnboardPatientData) => Promise<Patient>;
  addPractitionerCentre: (centreData: PractitionerCentre) => Promise<PractitionerCentre>;
  getPatientByLogin: (loginId: string) => Patient | undefined;
  getPractitionerCentreByLogin: (loginId: string) => PractitionerCentre | undefined;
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
      const storedPatients = localStorage.getItem('patients');
      const storedCentres = localStorage.getItem('practitionerCentres');
      
      const patientsToLoad = storedPatients ? JSON.parse(storedPatients) : initialPatients;
      if (patientsToLoad.length === 0 && initialPatients.length > 0) {
        setPatients(initialPatients);
      } else {
        setPatients(patientsToLoad);
      }
      
      setPractitionerCentres(storedCentres ? JSON.parse(storedCentres) : []);
      
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('patients', JSON.stringify(patients));
    }
  }, [patients, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('practitionerCentres', JSON.stringify(practitionerCentres));
    }
  }, [practitionerCentres, loading]);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    setPatients(prevPatients => 
      prevPatients.map(p => 
        p.id === patientId 
          ? {
              ...p,
              stages: p.stages.map((s, i) => i === stageIndex ? { ...s, status: newStatus } : s)
            }
          : p
      )
    );
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: PatientWithDetails) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Patient = {
      id: newId,
      name: patientData.fullName,
      loginId: patientData.loginId,
      practitioner: 'Default Practitioner',
      therapyStartDate: new Date().toISOString().split('T')[0],
      stages: allStages.map(stage => ({ ...stage, status: 'Pending', scheduledDate: new Date().toISOString().split('T')[0]}))
    };
    setPatients(prevPatients => [...prevPatients, newPatient]);
    return newPatient;
  };

  const onboardPatient = async (patientData: OnboardPatientData) => {
     const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
     const newPatient: Patient = {
      id: newId,
      name: patientData.name,
      practitioner: 'Assigned Practitioner',
      therapyStartDate: patientData.therapyStartDate,
      stages: patientData.stages,
     };
     setPatients(prev => [...prev, newPatient]);
     return newPatient;
  }

  const addPractitionerCentre = async (centreData: PractitionerCentre) => {
    const newId = `C${(practitionerCentres.length + 1).toString().padStart(3, '0')}`;
    const newCentre: PractitionerCentre = {
      ...centreData,
      centreId: newId,
    };
    setPractitionerCentres(prevCentres => [...prevCentres, newCentre]);
    return newCentre;
  }

  const getPatientByLogin = (loginId: string) => {
    return patients.find(p => p.loginId === loginId);
  }

  const getPractitionerCentreByLogin = (loginId: string) => {
    return practitionerCentres.find(p => p.loginId === loginId);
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
    <AppContext.Provider value={{ patients, practitionerCentres, loading, updatePatientStage, getPatientById, addPatient, onboardPatient, addPractitionerCentre, getPatientByLogin, getPractitionerCentreByLogin, getEstimatedWaitTime }}>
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
