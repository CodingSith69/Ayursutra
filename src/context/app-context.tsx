'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { collection, onSnapshot, doc, updateDoc, addDoc, getDoc, writeBatch, runTransaction, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { initialPatients, Patient, TherapyStageStatus, TherapyStage, allStages } from '@/lib/data';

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

async function seedInitialData() {
  try {
    await runTransaction(db, async (transaction) => {
      const patient1DocRef = doc(db, 'patients', '1');
      const patient1Doc = await transaction.get(patient1DocRef);

      if (patient1Doc.exists()) {
        console.log('Initial data already exists. Skipping seed.');
        return;
      }
      
      console.log('Seeding initial patient data...');
      for (const patient of initialPatients) {
        const patientDocRef = doc(db, 'patients', String(patient.id));
        transaction.set(patientDocRef, patient);
      }
    });
    console.log('Initial data check/seed complete.');
  } catch (error) {
    console.error("Error seeding initial data: ", error);
  }
}


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const performSeedingAndSubscribe = async () => {
      await seedInitialData();
      const unsub = onSnapshot(collection(db, 'patients'), (snapshot) => {
        const patientsFromDb: Patient[] = [];
        snapshot.forEach((doc) => {
          patientsFromDb.push({ id: Number(doc.id), ...doc.data() } as Patient);
        });
        setPatients(patientsFromDb.sort((a,b)=>a.id - b.id));
        setLoading(false);
      });
      return unsub;
    };

    const unsubscribePromise = performSeedingAndSubscribe();

    return () => {
      unsubscribePromise.then(unsub => {
        if (unsub) {
          unsub();
        }
      });
    };
  }, []);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    const patientRef = doc(db, 'patients', String(patientId));
    const patient = patients.find(p => p.id === patientId);

    if (patient) {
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
      
      await updateDoc(patientRef, { stages: updatedStages });
    }
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id' | 'practitioner'>) => {
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1;
    const newPatient: Omit<Patient, 'id'> = {
      practitioner: 'Dr. Vasant Lad',
      ...patientData,
    };
    const patientDocRef = doc(db, 'patients', String(newId));
    await setDoc(patientDocRef, newPatient);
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
