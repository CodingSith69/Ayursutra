'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialPatients, Patient, TherapyStageStatus, allStages, TherapyStage } from '@/lib/data';
import { initialPractitionerCentres } from '@/lib/practitioner-data';
import type { PatientWithDetails, PractitionerCentre } from '@/lib/types';

type OnboardPatientData = {
  name: string;
  therapyStartDate: string;
  stages: TherapyStage[];
  centreId: string;
}

interface AppContextType {
  patients: Patient[];
  practitionerCentres: PractitionerCentre[];
  loading: boolean;
  updatePatientStage: (
    patientId: number,
    stageIndex: number,
    newStatus: TherapyStageStatus
  ) => Promise<void>;
  getPatientById: (id: number) => Patient | undefined;
  addPatient: (patientData: PatientWithDetails) => Promise<Patient>;
  onboardPatient: (patientData: OnboardPatientData) => Promise<Patient>;
  addPractitionerCentre: (
    centreData: PractitionerCentre
  ) => Promise<PractitionerCentre>;
  getPatientByLogin: (loginId: string) => Patient | undefined;
  getPractitionerCentreByLogin: (
    loginId: string
  ) => PractitionerCentre | undefined;
  getEstimatedWaitTime: (patientId: number) => number;
  assignCentreToPatient: (patientId: number, centreId: string) => Promise<void>;
  getPatientsByCentre: (centreId: string) => Patient[];
  addPrecautionsToPatient: (patientId: number, precautions: string) => void;
  addFeedbackToPatient: (patientId: number, feedback: string) => void;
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
      // Always start with fresh data to avoid stale localStorage issues
      setPatients(initialPatients);
      setPractitionerCentres(initialPractitionerCentres);
      
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('patients', JSON.stringify(patients));
      localStorage.setItem('practitionerCentres', JSON.stringify(practitionerCentres));
    }
  }, [patients, practitionerCentres, loading]);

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
      practitioner: 'Default Practitioner', // This might need updating based on new logic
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
      loginId: `user${newId}`,
      practitioner: 'Assigned Practitioner', // This might need updating based on new logic
      therapyStartDate: patientData.therapyStartDate,
      stages: patientData.stages,
      centreId: patientData.centreId
     };
     setPatients(prev => [...prev, newPatient]);
     return newPatient;
  }

  const addPractitionerCentre = async (centreData: PractitionerCentre) => {
    const newCentre: PractitionerCentre = { ...centreData };
    setPractitionerCentres(prevCentres => [...prevCentres, newCentre]);
    return newCentre;
  }

  const getPatientByLogin = (loginId: string) => {
    return patients.find(p => p.loginId === loginId);
  }

  const getPractitionerCentreByLogin = (loginId: string) => {
    return practitionerCentres.find(p => p.loginId === loginId);
  }

  const getPatientsByCentre = (centreId: string) => {
    return patients.filter(p => p.centreId === centreId);
  }

    const addPrecautionsToPatient = (
      patientId: number,
      precautions: string
    ) => {
      setPatients((prevPatients) =>
        prevPatients.map((p) =>
          p.id === patientId ? { ...p, precautions: precautions } : p
        )
      );
    };

    const addFeedbackToPatient = (patientId: number, feedback: string) => {
      setPatients((prevPatients) =>
        prevPatients.map((p) =>
          p.id === patientId ? { ...p, feedback: feedback } : p
        )
      );
    };

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient || !currentPatient.centreId) return 0;

    const isPatientInProgress = currentPatient.stages.some(s => s.status === 'In-Progress');
    if (isPatientInProgress) return 0;
    
    const centrePatients = getPatientsByCentre(currentPatient.centreId);

    const patientsInProgress = centrePatients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    let waitTime = patientsInProgress.length * STAGE_DURATION;

    const waitingPatientsAhead = centrePatients.filter(p => 
        p.id < patientId && 
        p.stages.some(s => s.status === 'Pending') &&
        !p.stages.some(s => s.status === 'In-Progress') &&
        !p.stages.every(s => s.status === 'Completed')
    );
    
    waitTime += waitingPatientsAhead.length * STAGE_DURATION;

    return waitTime;
  };

  const assignCentreToPatient = async (patientId: number, centreId: string) => {
    setPatients(prevPatients => 
      prevPatients.map(p => 
        p.id === patientId 
          ? { ...p, centreId: centreId }
          : p
      )
    );
  };


  return (
    <AppContext.Provider
      value={{
        patients,
        practitionerCentres,
        loading,
        updatePatientStage,
        getPatientById,
        addPatient,
        onboardPatient,
        addPractitionerCentre,
        getPatientByLogin,
        getPractitionerCentreByLogin,
        getEstimatedWaitTime,
        assignCentreToPatient,
        getPatientsByCentre,
        addPrecautionsToPatient,
        addFeedbackToPatient,
      }}
    >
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
