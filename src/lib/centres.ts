'use client';

import { TherapyStage } from './data';

export interface Practitioner {
  practitionerId: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  availableSlots: string[];
  capacityPerDay: number;
}

export interface PanchakarmaCentre {
  centreId: string;
  centreName: string;
  registrationNumber: string;
  type: string;
  contactPerson: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  geoCoordinates: { lat: number; lng: number };
  phoneNumber: string;
  email: string;
  website: string;
  practitioners: Practitioner[];
  therapies: string[];
  averageSessionDuration: number;
  costPerSession: number;
  loginId: string;
  role: string;
}

export const allCentres: PanchakarmaCentre[] = [
  {
    centreId: 'C001',
    centreName: 'Ayush Panchakarma Wellness Clinic',
    registrationNumber: 'AYUSH-DEL-2023-091',
    type: 'Clinic',
    contactPerson: 'Dr. Ramesh Sharma',
    address: '12-B, Vikas Marg, Laxmi Nagar, East Delhi',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110092',
    geoCoordinates: { lat: 28.639, lng: 77.289 },
    phoneNumber: '+91-9810012345',
    email: 'info@ayushwellness.in',
    website: 'http://ayushwellness.in',
    practitioners: [
      {
        practitionerId: 'P001',
        name: 'Dr. Ramesh Sharma',
        qualification: 'BAMS',
        specialization: 'General Panchakarma',
        experienceYears: 12,
        availableSlots: ['Mon-Fri 10:00-13:00', 'Mon-Fri 16:00-19:00'],
        capacityPerDay: 8,
      },
    ],
    therapies: ['Vamana', 'Virechana', 'Basti', 'Abhyanga'],
    averageSessionDuration: 60,
    costPerSession: 1500,
    loginId: 'ayushclinic',
    role: 'practitioner',
  },
  {
    centreId: 'C002',
    centreName: 'Kerala Ayurveda Chikitsa Kendra',
    registrationNumber: 'AYUSH-DEL-2022-045',
    type: 'Wellness Centre',
    contactPerson: 'Dr. Priya Nair',
    address: '22, Preet Vihar, East Delhi',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110092',
    geoCoordinates: { lat: 28.6398, lng: 77.3156 },
    phoneNumber: '+91-9811122233',
    email: 'contact@keralaayurvedaed.in',
    website: 'http://keralaayurvedaed.in',
    practitioners: [
      {
        practitionerId: 'P002',
        name: 'Dr. Priya Nair',
        qualification: 'MD Ayurveda',
        specialization: 'Neurology & Detox',
        experienceYears: 15,
        availableSlots: ['Tue-Sat 09:00-12:00', 'Tue-Sat 15:00-18:00'],
        capacityPerDay: 10,
      },
      {
        practitionerId: 'P003',
        name: 'Dr. Sanjay Gupta',
        qualification: 'BAMS',
        specialization: 'Orthopedic Rehabilitation',
        experienceYears: 9,
        availableSlots: ['Mon-Fri 11:00-14:00'],
        capacityPerDay: 6,
      },
    ],
    therapies: ['Basti', 'Nasya', 'Raktamokshana', 'Abhyanga'],
    averageSessionDuration: 75,
    costPerSession: 1800,
    loginId: 'keralaayurveda',
    role: 'practitioner',
  },
  {
    centreId: 'C003',
    centreName: 'Jiva Ayurveda Clinic',
    registrationNumber: 'AYUSH-UP-2021-112',
    type: 'Clinic',
    contactPerson: 'Dr. Pratap Chauhan',
    address: 'Sector 18, Noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    geoCoordinates: { lat: 28.5704, lng: 77.3216 },
    phoneNumber: '+91-9999988888',
    email: 'info@jiva.com',
    website: 'http://www.jiva.com',
    practitioners: [
      {
        practitionerId: 'P004',
        name: 'Dr. Anil Kumar',
        qualification: 'BAMS',
        specialization: 'Skin & Hair',
        experienceYears: 10,
        availableSlots: ['Mon-Sat 10:00-18:00'],
        capacityPerDay: 12,
      },
    ],
    therapies: ['Vamana', 'Nasya', 'Abhyanga'],
    averageSessionDuration: 45,
    costPerSession: 1200,
    loginId: 'jivanoida',
    role: 'practitioner',
  },
  {
    centreId: 'C004',
    centreName: 'Patanjali Chikitsalaya',
    registrationNumber: 'AYUSH-HAR-2020-007',
    type: 'Treatment Center',
    contactPerson: 'Acharya Balkrishna',
    address: 'Patanjali Yogpeeth, Haridwar',
    city: 'Haridwar',
    state: 'Uttarakhand',
    pincode: '249405',
    geoCoordinates: { lat: 29.955, lng: 78.066 },
    phoneNumber: '+91-1334-240008',
    email: 'divyayoga@divyayoga.com',
    website: 'http://www.divyayoga.com',
    practitioners: [
      {
        practitionerId: 'P005',
        name: 'Dr. Sumit Sharma',
        qualification: 'MD Ayurveda',
        specialization: 'Lifestyle Disorders',
        experienceYears: 18,
        availableSlots: ['Mon-Sun 08:00-17:00'],
        capacityPerDay: 25,
      },
    ],
    therapies: ['Virechana', 'Basti', 'Shirodhara'],
    averageSessionDuration: 90,
    costPerSession: 2500,
    loginId: 'patanjali',
    role: 'practitioner',
  },
  {
    centreId: 'C005',
    centreName: 'Vaidya Kottakkal Arya Vaidya Sala',
    registrationNumber: 'AYUSH-KER-1999-001',
    type: 'Hospital',
    contactPerson: 'Dr. P.M. Varier',
    address: 'Kottakkal, Malappuram',
    city: 'Kottakkal',
    state: 'Kerala',
    pincode: '676503',
    geoCoordinates: { lat: 11.00, lng: 76.00 },
    phoneNumber: '+91-483-2808000',
    email: 'mail@aryavaidyasala.com',
    website: 'http://www.aryavaidyasala.com',
    practitioners: [
      {
        practitionerId: 'P006',
        name: 'Dr. Madhavan Kutty',
        qualification: 'BAMS',
        specialization: 'Chronic Ailments',
        experienceYears: 25,
        availableSlots: ['Mon-Sat 09:00-13:00'],
        capacityPerDay: 15,
      },
    ],
    therapies: ['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana'],
    averageSessionDuration: 120,
    costPerSession: 3000,
    loginId: 'kottakkal',
    role: 'practitioner',
  },
];
