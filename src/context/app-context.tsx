'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { collection, onSnapshot, doc, updateDoc, addDoc, getDoc, writeBatch } from 'firebase/firestore';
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
  const patientsRef = collection(db, 'patients');
  // Use a transaction or batch to ensure all or nothing
  const batch = writeBatch(db);
  let hasData = false;
  for(const patient of initialPatients) {
    const patientDocRef = doc(db, 'patients', String(patient.id));
    const docSnap = await getDoc(patientDocRef);
    if (docSnap.exists()) {
      hasData = true;
      break;
    }
    batch.set(patientDocRef, patient);
  }

  if (!hasData) {
    await batch.commit();
    console.log('Initial patient data seeded.');
  }
}


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedInitialData();
    const unsub = onSnapshot(collection(db, 'patients'), (snapshot) => {
      const patientsFromDb: Patient[] = [];
      snapshot.forEach((doc) => {
        patientsFromDb.push({ id: Number(doc.id), ...doc.data() } as Patient);
      });
      setPatients(patientsFromDb.sort((a,b)=>a.id - b.id));
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    const patientRef = doc(db, 'patients', String(patientId));
    const patient = patients.find(p => p.id === patientId);

    if (patient) {
      const updatedStages = [...patient.stages];
      const currentStage = updatedStages[stageIndex];
          
      if (currentStage) {
        if (newStatus === 'In-Progress') {
          for (let i = 0; i < updatedStages.length; i++) {
            if (updatedStages[i].status === 'In-Progress') {
              updatedStages[i].status = 'Pending';
            }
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
    const newPatient: Patient = {
      id: newId,
      practitioner: 'Dr. Vasant Lad',
      ...patientData,
    };
    await addDoc(collection(db, 'patients'), newPatient);
  };

  const getEstimatedWaitTime = (patientId: number) => {
    const currentPatient = getPatientById(patientId);
    if (!currentPatient) return 0;

    const nextPendingStageIndex = currentPatient.stages.findIndex(
      (s) => s.status === 'Pending'
    );

    if (nextPendingStageIndex === -1) return 0;

    const patientsInProgress = patients.filter((p) =>
      p.stages.some((s) => s.status === 'In-Progress')
    );

    return patientsInProgress.length * STAGE_DURATION;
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
