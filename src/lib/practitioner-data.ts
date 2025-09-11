import type { PractitionerCentre } from './types';

export const initialPractitionerCentres: PractitionerCentre[] = [
  {
    centreId: 'PC001',
    centreName: 'Ayurveda Wellness Hub',
    registrationNumber: 'AYUSH-KL-2023-001',
    type: 'Wellness Centre',
    contactPerson: 'Dr. Priya Nair',
    address: '123 Wellness Lane, Green Valley',
    city: 'Kochi',
    state: 'Kerala',
    pincode: '682001',
    phoneNumber: '9876543210',
    email: 'contact@ayurvedahub.com',
    website: 'https://ayurvedahub.com',
    loginId: 'priya',
    password: 'password', // In a real app, this would be hashed
    role: 'practitioner',
    therapies: ['Vamana', 'Virechana', 'Basti', 'Nasya', 'Raktamokshana'],
    averageSessionDuration: 90,
    practitioners: [
      {
        name: 'Dr. Priya Nair',
        qualification: 'BAMS, MD (Ayurveda)',
        specialization: 'Panchakarma Specialist',
        experienceYears: 15,
        capacityPerDay: 10,
      },
      {
        name: 'Dr. Ramesh Sharma',
        qualification: 'BAMS',
        specialization: 'General Panchakarma',
        experienceYears: 8,
        capacityPerDay: 8,
      },
    ],
  },
];
