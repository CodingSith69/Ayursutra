import { Brain, ArrowDownCircle, Feather, HeartPulse, Recycle, Waves, ShowerHead, Droplets, Leaf } from 'lucide-react';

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
  centreId?: string; // Associate patient with a centre
}

// Base definitions for all possible stages
export const allStages: Omit<TherapyStage, 'status' | 'scheduledDate'>[] = [
  { name: 'Vamana', description: 'Therapeutic Emesis', icon: Feather },
  { name: 'Virechana', description: 'Purgation Therapy', icon: ArrowDownCircle },
  { name: 'Basti', description: 'Enema Therapy', icon: Recycle },
  { name: 'Nasya', description: 'Nasal Administration', icon: Brain },
  { name: 'Raktamokshana', description: 'Blood Purification', icon: HeartPulse },
  { name: 'Shirodhara', description: 'Forehead Oil Flow', icon: Waves },
  { name: 'Abhyanga', description: 'Full Body Massage', icon: ShowerHead },
  { name: 'Swedana', description: 'Herbal Steam Bath', icon: Droplets },
  { name: 'Pizhichil', description: 'Rich Oil Massage', icon: Leaf },
  { name: 'Navarakizhi', description: 'Rice Bolus Massage', icon: Leaf },
  { name: 'Udwartana', description: 'Powder Massage', icon: Leaf },
];

function createPatientStages(statuses: TherapyStageStatus[]): TherapyStage[] {
  // Use a subset of allStages for initial patients for simplicity
  const patientSpecificStages = [allStages[0], allStages[1], allStages[2], allStages[3], allStages[4]];
  return patientSpecificStages.map((stage, index) => ({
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
    centreId: 'C001',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 2,
    name: 'Sunita Mehra',
    loginId: 'sunita55',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-07-18',
    centreId: 'C001',
    stages: createPatientStages(['Completed', 'Completed', 'In-Progress', 'Pending', 'Pending']),
  },
  {
    id: 3,
    name: 'Rahul Bansal',
    loginId: 'rahulb',
    practitioner: 'Dr. Anil Kumar',
    therapyStartDate: '2024-07-22',
    centreId: 'C002',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 4,
    name: 'Vikram Singh',
    loginId: 'vikrams',
    practitioner: 'Dr. Anil Kumar',
    therapyStartDate: '2024-07-25',
    centreId: 'C002',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 5,
    name: 'Priya Patel',
    loginId: 'priyap',
    practitioner: 'Dr. Sunita Gupta',
    therapyStartDate: '2024-07-26',
    centreId: 'C003',
    stages: createPatientStages(['Completed', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 6,
    name: 'Rohan Joshi',
    loginId: 'rohanj',
    practitioner: 'Dr. Kavita Raghavan',
    therapyStartDate: '2024-07-28',
    centreId: 'C004',
    stages: createPatientStages(['In-Progress', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 7,
    name: 'Anjali Verma',
    loginId: 'anjaliv',
    practitioner: 'Vaidya Ramdev Singh',
    therapyStartDate: '2024-07-29',
    centreId: 'C005',
    stages: createPatientStages(['Completed', 'Completed', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 8,
    name: 'Karan Malhotra',
    loginId: 'karanm',
    practitioner: 'Dr. Anjali Verma',
    therapyStartDate: '2024-07-30',
    centreId: 'C006',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 9,
    name: 'Sneha Reddy',
    loginId: 'snehar',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-01',
    centreId: 'C001',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 10,
    name: 'Manish Agarwal',
    loginId: 'manisha',
    practitioner: 'Dr. Anil Kumar',
    therapyStartDate: '2024-08-02',
    centreId: 'C002',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 11,
    name: 'Geeta Rao',
    loginId: 'geetar',
    practitioner: 'Dr. Sunita Gupta',
    therapyStartDate: '2024-08-03',
    centreId: 'C003',
    stages: createPatientStages(['Completed', 'Completed', 'Completed', 'In-Progress', 'Pending']),
  },
  {
    id: 12,
    name: 'Arjun Desai',
    loginId: 'arjund',
    practitioner: 'Dr. Kavita Raghavan',
    therapyStartDate: '2024-08-05',
    centreId: 'C004',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 13,
    name: 'Nisha Gupta',
    loginId: 'nishag',
    practitioner: 'Vaidya Ramdev Singh',
    therapyStartDate: '2024-08-06',
    centreId: 'C005',
    stages: createPatientStages(['Completed', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 14,
    name: 'Sameer Khan',
    loginId: 'sameerk',
    practitioner: 'Dr. Anjali Verma',
    therapyStartDate: '2024-08-07',
    centreId: 'C006',
    stages: createPatientStages(['In-Progress', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 15,
    name: 'Meera Iyer',
    loginId: 'meerai',
    practitioner: 'Dr. Priya Nair',
    therapyStartDate: '2024-08-08',
    centreId: 'C001',
    stages: createPatientStages(['Completed', 'Completed', 'In-Progress', 'Pending', 'Pending']),
  },
  {
    id: 16,
    name: 'Deepak Kumar',
    loginId: 'deepakk',
    practitioner: 'Dr. Anil Kumar',
    therapyStartDate: '2024-08-10',
    centreId: 'C002',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 17,
    name: 'Pooja Sharma',
    loginId: 'poojas',
    practitioner: 'Dr. Sunita Gupta',
    therapyStartDate: '2024-08-11',
    centreId: 'C003',
    stages: createPatientStages(['Completed', 'Completed', 'Completed', 'Completed', 'In-Progress']),
  },
  {
    id: 18,
    name: 'Rajesh Pillai',
    loginId: 'rajeshp',
    practitioner: 'Dr. Kavita Raghavan',
    therapyStartDate: '2024-08-12',
    centreId: 'C004',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 19,
    name: 'Alisha Jain',
    loginId: 'alishaj',
    practitioner: 'Vaidya Ramdev Singh',
    therapyStartDate: '2024-08-14',
    centreId: 'C005',
    stages: createPatientStages(['Completed', 'In-Progress', 'Pending', 'Pending', 'Pending']),
  },
  {
    id: 20,
    name: 'Vivek Nair',
    loginId: 'vivekn',
    practitioner: 'Dr. Anjali Verma',
    therapyStartDate: '2024-08-15',
    centreId: 'C006',
    stages: createPatientStages(['Pending', 'Pending', 'Pending', 'Pending', 'Pending']),
  },
];

    