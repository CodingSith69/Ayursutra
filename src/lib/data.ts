import { Brain, ArrowDownCircle, Feather, HeartPulse, Recycle } from 'lucide-react';
import type { PanchakarmaCentre } from './centres';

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
  centre?: PanchakarmaCentre;
}

// Base definitions for all possible stages
export const allStages: Omit<TherapyStage, 'status' | 'scheduledDate'>[] = [
  { name: 'Vamana', description: 'Therapeutic Emesis', icon: Feather },
  { name: 'Virechana', description: 'Purgation Therapy', icon: ArrowDownCircle },
  { name: 'Basti', description: 'Enema Therapy', icon: Recycle },
  { name: 'Nasya', description: 'Nasal Administration', icon: Brain },
  { name: 'Raktamokshana', description: 'Blood Purification', icon: HeartPulse },
];

export const initialPatients: Patient[] = [];
