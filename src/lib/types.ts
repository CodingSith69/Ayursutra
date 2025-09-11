import { z } from 'zod';
import type { TherapyStage } from './data';

// Schema for a single practitioner within a centre
export const practitionerSchema = z.object({
  practitionerId: z.string().optional(), // Will be assigned on creation
  name: z.string().min(2, 'Name is required'),
  qualification: z.string().min(2, 'Qualification is required'),
  specialization: z.string(),
  experienceYears: z.number().min(0),
  availableSlots: z.array(z.string()).optional(),
  capacityPerDay: z.number().min(1),
});

// Schema for the entire practitioner centre
export const practitionerCentreSchema = z.object({
  centreId: z.string().optional(), // Will be assigned on creation
  centreName: z.string().min(3, 'Centre name is required'),
  registrationNumber: z.string().optional(),
  type: z.enum(['Clinic', 'Wellness Centre', 'Hospital', 'Independent Practitioner']),
  contactPerson: z.string().min(2, 'Contact person is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(6, 'Pincode is required'),
  geoCoordinates: z.object({ lat: z.number(), lng: z.number() }).optional(),
  phoneNumber: z.string().min(10, 'Phone number is required'),
  email: z.string().email('Invalid email address'),
  website: z.string().url().optional().or(z.literal('')),
  practitioners: z.array(practitionerSchema).min(1, 'At least one practitioner is required'),
  therapies: z.array(z.string()).min(1, 'Select at least one therapy'),
  capacityPerDay: z.number().optional(), // Calculated from practitioners
  averageSessionDuration: z.number().min(1, 'Session duration must be positive'),
  costPerSession: z.number().min(0).optional(),
  loginId: z.string().min(3, 'Login ID must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.literal('practitioner').default('practitioner'),
});


// Schema for a patient
export const patientSchema = z.object({
  id: z.number().optional(),
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  gender: z.enum(['Male', 'Female', 'Other']),
  age: z.number().min(1, { message: "Age must be a positive number." }),
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  address: z.string().min(5, { message: "Address is required." }),
  patientHistory: z.string().optional(),
  presentComplaints: z.string().min(1, { message: "Reason for therapy is required." }),
  allergies: z.string().optional(),
  currentMedications: z_string().optional(),
  doctorAssigned: z.string().optional(),
  therapyPlan: z.array(z.any()).optional(),
  sessionHistory: z.array(z.any()).optional(),
  progressNotes: z.string().optional(),
  notificationPreference: z.enum(['SMS', 'Email', 'In-App']).default('Email'),
  reminderTime: z.number().default(2),
  loginId: z.string().min(3, { message: "Login ID must be at least 3 characters." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  role: z.literal('patient').default('patient'),
  // Fields from old Patient type that are still needed
  stages: z.array(z.any()).optional(), // Therapy stages
  therapyStartDate: z.string().optional(),
});


export type Practitioner = z.infer<typeof practitionerSchema>;
export type PractitionerCentre = z.infer<typeof practitionerCentreSchema>;
export type PatientWithDetails = z.infer<typeof patientSchema>;
