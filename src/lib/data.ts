import { Brain, ArrowDownCircle, Feather, HeartPulse, Recycle } from 'lucide-react';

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
}

// Base definitions for all possible stages
export const allStages: Omit<TherapyStage, 'status' | 'scheduledDate'>[] = [
  { name: 'Vamana', description: 'Therapeutic Emesis', icon: Feather },
  { name: 'Virechana', description: 'Purgation Therapy', icon: ArrowDownCircle },
  { name: 'Basti', description: 'Enema Therapy', icon: Recycle },
  { name: 'Nasya', description: 'Nasal Administration', icon: Brain },
  { name: 'Raktamokshana', description: 'Blood Purification', icon: HeartPulse },
];

export const initialPatients: Patient[] = [
  {
    id: 1,
    name: 'Anika Sharma',
    practitioner: 'Dr. Vasant Lad',
    therapyStartDate: '2024-08-01',
    stages: [
      { name: 'Vamana', description: 'Therapeutic Emesis', status: 'Completed', scheduledDate: '2024-08-05', icon: Feather },
      { name: 'Virechana', description: 'Purgation Therapy', status: 'In-Progress', scheduledDate: '2024-08-10', icon: ArrowDownCircle },
      { name: 'Basti', description: 'Enema Therapy', status: 'Pending', scheduledDate: '2024-08-15', icon: Recycle },
      { name: 'Nasya', description: 'Nasal Administration', status: 'Pending', scheduledDate: '2024-08-20', icon: Brain },
      { name: 'Raktamokshana', description: 'Blood Purification', status: 'Pending', scheduledDate: '2024-08-25', icon: HeartPulse },
    ],
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    practitioner: 'Dr. Vasant Lad',
    therapyStartDate: '2024-08-03',
    stages: [
      { name: 'Vamana', description: 'Therapeutic Emesis', status: 'Pending', scheduledDate: '2024-08-07', icon: Feather },
      { name: 'Virechana', description: 'Purgation Therapy', status: 'Pending', scheduledDate: '2024-08-12', icon: ArrowDownCircle },
      { name: 'Basti', description: 'Enema Therapy', status: 'Pending', scheduledDate: '2024-08-17', icon: Recycle },
      { name: 'Nasya', description: 'Nasal Administration', status: 'Pending', scheduledDate: '2024-08-22', icon: Brain },
      { name: 'Raktamokshana', description: 'Blood Purification', status: 'Pending', scheduledDate: '2024-08-27', icon: HeartPulse },
    ],
  },
];
