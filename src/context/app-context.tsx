'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { initialPatients, Patient, TherapyStageStatus } from '@/lib/data';
import { db } from '@/lib/firebase';
import { collection, doc, getDocs, onSnapshot, runTransaction, setDoc, writeBatch } from 'firebase/firestore';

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
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const patientsCollectionRef = collection(db, 'patients');

    const initializeAndListen = async () => {
      setLoading(true);
      try {
        // One-time check to see if we need to seed the database
        const initialSnapshot = await getDocs(patientsCollectionRef);
        if (initialSnapshot.empty) {
          console.log("Seeding database with initial patients...");
          const batch = writeBatch(db);
          initialPatients.forEach(patient => {
            const patientDocRef = doc(db, 'patients', patient.id.toString());
            batch.set(patientDocRef, patient);
          });
          await batch.commit();
        }
      } catch (error) {
        console.error("Error during initial data check/seed: ", error);
      }

      // Now, set up the real-time listener
      const unsubscribe = onSnapshot(patientsCollectionRef, (snapshot) => {
        const patientsData = snapshot.docs.map(doc => ({ id: Number(doc.id), ...doc.data() } as Patient));
        setPatients(patientsData.sort((a, b) => a.id - b.id));
        setLoading(false);
      }, (error) => {
        console.error("Error fetching patients with onSnapshot: ", error);
        setLoading(false);
      });

      return unsubscribe;
    };

    const unsubscribePromise = initializeAndListen();

    return () => {
      unsubscribePromise.then(unsubscribe => {
        if (unsubscribe) {
          unsubscribe();
        }
      });
    };
  }, []);
  
  const updatePatientStage = async (patientId: number, stageIndex: number, newStatus: TherapyStageStatus) => {
    try {
        await runTransaction(db, async (transaction) => {
            // If setting a stage to 'In-Progress', ensure no other stage is 'In-Progress' for any patient
            if (newStatus === 'In-Progress') {
                const patientsCollectionRef = collection(db, 'patients');
                const querySnapshot = await getDocs(patientsCollectionRef);
                querySnapshot.forEach(patientDoc => {
                    const patientData = patientDoc.data() as Patient;
                    const needsUpdate = patientData.stages.some(s => s.status === 'In-Progress');
                    if (needsUpdate) {
                        const updatedStages = patientData.stages.map(s => s.status === 'In-Progress' ? { ...s, status: 'Pending' } : s);
                        const currentPatientDocRef = doc(db, 'patients', patientDoc.id.toString());
                        transaction.update(currentPatientDocRef, { stages: updatedStages });
                    }
                });
            }

            const patientDocRef = doc(db, 'patients', patientId.toString());
            const patientDoc = await transaction.get(patientDocRef);

            if (patientDoc.exists()) {
                const patientData = patientDoc.data() as Patient;
                const updatedStages = [...patientData.stages];
                if (updatedStages[stageIndex]) {
                    updatedStages[stageIndex].status = newStatus;
                }
                transaction.update(patientDocRef, { stages: updatedStages });
            }
        });
    } catch (error) {
        console.error("Error updating patient stage: ", error);
    }
  };
  
  const getPatientById = (id: number) => {
    return patients.find(patient => patient.id === id);
  }

  const addPatient = async (patientData: Omit<Patient, 'id' | 'practitioner'>) => {
    try {
        let newId = 1;
        if(patients.length > 0){
            newId = Math.max(...patients.map(p => p.id)) + 1
        }
        
        const newPatient: Patient = {
            id: newId,
            practitioner: 'Dr. Vasant Lad',
            ...patientData
        };

        const patientDocRef = doc(db, 'patients', newId.toString());
        await setDoc(patientDocRef, newPatient);
    } catch (error) {
        console.error("Error adding new patient:", error);
    }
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
