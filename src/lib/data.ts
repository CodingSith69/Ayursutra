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

function createPatientStages(statuses: TherapyStageStatus[], therapyPlan: string[]): TherapyStage[] {
  const therapyStages = therapyPlan
    .map(planName => allStages.find(stage => stage.name === planName))
    .filter((stage): stage is Omit<TherapyStage, 'status' | 'scheduledDate'> => !!stage);
  
  return therapyStages.map((stage, index) => ({
    ...stage,
    status: statuses[index] || 'Pending',
    scheduledDate: new Date(new Date().setDate(new Date().getDate() + index * 3)).toISOString().split('T')[0],
  }));
}

export const initialPatients: Patient[] = [
  {
    id: 1,
    name: 'Amit Khanna',
    loginId: 'amitk',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-07-20',
    stages: createPatientStages(['Completed', 'In-Progress'], ['Virechana', 'Vamana']),
  },
  {
    id: 2,
    name: 'Sunita Mehra',
    loginId: 'sunita55',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-07-18',
    stages: createPatientStages(['Completed', 'Completed'], ['Basti', 'Nasya']),
  },
  {
    id: 3,
    name: 'Rahul Bansal',
    loginId: 'rahulb',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-07-22',
    stages: createPatientStages(['Pending', 'Pending'], ['Nasya', 'Raktamokshana']),
  },
];
