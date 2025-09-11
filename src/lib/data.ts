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
    name: 'Amit Khanna',
    loginId: 'amitk',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-07-20',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 2,
    name: 'Sunita Mehra',
    loginId: 'sunita55',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-07-18',
    stages: createPatientStages(['Completed', 'Completed', 'In-Progress', 'Pending', 'Pending']),
  },
  {
    id: 3,
    name: 'Rahul Bansal',
    loginId: 'rahulb',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-07-22',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 4,
    name: 'Vikram Singh',
    loginId: 'vikrams',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-07-25',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 5,
    name: 'Priya Patel',
    loginId: 'priyap',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-07-26',
    stages: createPatientStages(['Completed', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 6,
    name: 'Rohan Joshi',
    loginId: 'rohanj',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-07-28',
    stages: createPatientStages(['In-Progress', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 7,
    name: 'Anjali Verma',
    loginId: 'anjaliv',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-07-29',
    stages: createPatientStages(['Completed', 'Completed', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 8,
    name: 'Karan Malhotra',
    loginId: 'karanm',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-07-30',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 9,
    name: 'Sneha Reddy',
    loginId: 'snehar',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-08-01',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 10,
    name: 'Manish Agarwal',
    loginId: 'manisha',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-08-02',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 11,
    name: 'Geeta Rao',
    loginId: 'geetar',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-03',
    stages: createPatientStages(['Completed', 'Completed', 'Completed', 'In-Progress', 'Pending']),
  },
  {
    id: 12,
    name: 'Arjun Desai',
    loginId: 'arjund',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-08-05',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 13,
    name: 'Nisha Gupta',
    loginId: 'nishag',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-08-06',
    stages: createPatientStages(['Completed', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 14,
    name: 'Sameer Khan',
    loginId: 'sameerk',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-07',
    stages: createPatientStages(['In-Progress', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 15,
    name: 'Meera Iyer',
    loginId: 'meerai',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-08-08',
    stages: createPatientStages(['Completed', 'Completed', 'In-Progress', 'Pending', 'Pending']),
  },
  {
    id: 16,
    name: 'Deepak Kumar',
    loginId: 'deepakk',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-08-10',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 17,
    name: 'Pooja Sharma',
    loginId: 'poojas',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-11',
    stages: createPatientStages(['Completed', 'Completed', 'Completed', 'Completed', 'In-Progress']),
  },
  {
    id: 18,
    name: 'Rajesh Pillai',
    loginId: 'rajeshp',
    practitioner: 'Dr. Sanjay Gupta',
    therapyStartDate: '2024-08-12',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 19,
    name: 'Alisha Jain',
    loginId: 'alishaj',
    practitioner: 'Dr. Ramesh Sharma',
    therapyStartDate: '2024-08-14',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 20,
    name: 'Vivek Nair',
    loginId: 'vivekn',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-15',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
];
