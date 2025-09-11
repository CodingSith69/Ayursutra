import { Brain, ArrowDownCircle, Feather, HeartPulse, Recycle } from 'lucide-react';
import type { PatientWithDetails } from './types';

export type TherapyStageStatus = 'Pending' | 'In-Progress' | 'Completed';

export interface TherapyStage {
  name: string;
  description: string;
  status: TherapyStageStatus;
  scheduledDate: string;
  icon: React.ElementType;
}

export interface Patient {
  id: number;
  name: string;
  practitioner: string;
  therapyStartDate: string;
  stages: TherapyStage[];
  loginId?: string;
}

// Base definitions for all possible stages
export const allStages: Omit<TherapyStage, 'status' | 'scheduledDate'>[] = [
  { name: 'Vamana', description: 'Therapeutic Emesis', icon: Feather },
  { name: 'Virechana', description: 'Purgation Therapy', icon: ArrowDownCircle },
  { name: 'Basti', description: 'Enema Therapy', icon: Recycle },
  { name: 'Nasya', description: 'Nasal Administration', icon: Brain },
  { name: 'Raktamokshana', description: 'Blood Purification', icon: HeartPulse },
];

function createPatientStages(statuses: TherapyStageStatus[]): TherapyStage[] {
  return allStages.map((stage, index) => ({
    ...stage,
    status: statuses[index] || 'Pending',
    scheduledDate: new Date(new Date().setDate(new Date().getDate() + index * 3)).toISOString().split('T')[0],
  }));
}

export const initialPatients: Patient[] = [
  {
    id: 1,
    name: 'Anjali Sharma',
    loginId: 'anjali',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-05-20',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    loginId: 'rajesh',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-05-18',
    stages: createPatientStages(['Completed', 'Completed', 'Completed', 'Completed', 'Completed']),
  },
  {
    id: 3,
    name: 'Priya Singh',
    loginId: 'priya',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-05-22',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
    {
    id: 4,
    name: 'Amit Patel',
    loginId: 'amit',
    practitioner: 'Dr. Anil Kumar',
    therapyStartDate: '2024-05-21',
    stages: createPatientStages(['Completed', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
];
