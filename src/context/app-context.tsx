'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, doc, updateDoc, addDoc, getDocs, writeBatch, setDoc } from 'firebase/firestore';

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
  const patientsCollection = collection(db, 'patients');
  const snapshot = await getDocs(patientsCollection);

  if (snapshot.empty) {
    console.log('No data found. Seeding initial patients.');
    const batch = writeBatch(db);
    initialPatients.forEach(patient => {
      const docRef = doc(patientsCollection, String(patient.id));
      batch.set(docRef, patient);
    });
    await batch.commit();
  } else {
    console.log('Data already exists. Skipping seed.');
  }
}


export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedInitialData().then(() => {
        const patientsCollection = collection(db, 'patients');
        const unsubscribe = onSnapshot(patientsCollection, (snapshot) => {
            const patientsData = snapshot.docs.map(doc => ({ ...doc.data() } as Patient)).sort((a,b) => a.id - b.id);
            setPatients(patientsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching patients:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }).catch(error => {
        console.error("Error seeding data:", error);
        setLoading(false);
    });
  }, []);

  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    const patientDocRef = doc(db, 'patients', String(patientId));
    const patient = patients.find(p => p.id === patientId);

    if (patient) {
        const updatedStages = [...patient.stages];
        const currentStage = updatedStages[stageIndex];
        
        if (currentStage) {
            if (newStatus === 'In-Progress') {
                // If we are setting a stage to 'In-Progress', any other 'In-Progress' stage for any patient should be set to 'Pending'
                // to ensure only one session is active at a time across all patients.
                const allPatients = [...patients];
                const batch = writeBatch(db);

                allPatients.forEach(p => {
                    const inProgressIndex = p.stages.findIndex(s => s.status === 'In-Progress');
                    if (inProgressIndex > -1) {
                        const otherPatientDocRef = doc(db, 'patients', String(p.id));
                        const otherPatientStages = [...p.stages];
                        otherPatientStages[inProgressIndex].status = 'Pending';
                        batch.update(otherPatientDocRef, { stages: otherPatientStages });
                    }
                });

                await batch.commit();
            }

            updatedStages[stageIndex] = { ...currentStage, status: newStatus };
            await updateDoc(patientDocRef, { stages: updatedStages });
        }
    }
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id' | 'practitioner'>) => {
    const patientsCollection = collection(db, 'patients');
    const snapshot = await getDocs(patientsCollection);
    const newId = snapshot.size > 0 ? Math.max(...snapshot.docs.map(d => Number(d.id))) + 1 : 1;
    
    const newPatient: Patient = {
      id: newId,
      practitioner: 'Dr. Vasant Lad',
      ...patientData,
    };
    await setDoc(doc(db, 'patients', String(newId)), newPatient);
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
