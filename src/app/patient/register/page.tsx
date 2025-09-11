'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppContext } from '@/context/app-context';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Upload } from 'lucide-react';
import { patientSchema } from '@/lib/types';


type FormValues = z.infer<typeof patientSchema>;

const pastMedicalHistoryOptions = [
  "Diabetes",
  "Hypertension",
  "Asthma",
  "Arthritis",
  "None",
  "Other",
];

export default function PatientRegisterPage() {
  const router = useRouter();
  const { addPatient } = useAppContext();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      fullName: '',
      gender: 'Other',
      age: 0,
      phoneNumber: '',
      email: '',
      address: '',
      patientHistory: '',
      presentComplaints: '',
      allergies: '',
      currentMedications: '',
      loginId: '',
      password: '',
    },
  });
  
  const watchPatientHistory = form.watch('patientHistory');

  async function onSubmit(values: FormValues) {
    const newPatient = await addPatient(values);

    toast({
      title: 'Registration Successful',
      description: `Welcome, ${values.fullName}! You can now log in.`,
    });

    router.push(`/patient/${newPatient.id}`);
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <UserPlus className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl font-bold font-headline">
                Patient Registration
              </CardTitle>
              <CardDescription>
                Create your account to begin your wellness journey.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <h3 className="text-lg font-semibold border-b pb-2">Personal Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                 <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Enter your full name" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <FormField control={form.control} name="age" render={({ field }) => (
                    <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" placeholder="Enter your age" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>

               <FormField control={form.control} name="gender" render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Gender</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4">
                      <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Male" /></FormControl><FormLabel className="font-normal">Male</FormLabel></FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Female" /></FormControl><FormLabel className="font-normal">Female</FormLabel></FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Other" /></FormControl><FormLabel className="font-normal">Other</FormLabel></FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="Enter your phone number" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
               <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="Enter your address" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

              <h3 className="text-lg font-semibold border-b pb-2">Medical Information</h3>
              
              <div className="space-y-2">
                <FormField control={form.control} name="presentComplaints" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reason for Therapy (Optional)</FormLabel>
                    <FormControl><Textarea placeholder="Describe the reason you are seeking Panchakarma therapy." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button variant="outline" size="sm" type="button" disabled><Upload className="mr-2 h-4 w-4" /> Upload Document</Button>
              </div>

              <div className="space-y-2">
                 <FormField control={form.control} name="patientHistory" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Past Medical History (Optional)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select from options" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {pastMedicalHistoryOptions.map(option => (
                                    <SelectItem key={option} value={option}>{option}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {watchPatientHistory === 'Other' && (
                            <FormControl className="mt-2">
                                <Textarea placeholder="Please specify other medical history" {...field} />
                            </FormControl>
                        )}
                        <FormMessage />
                    </FormItem>
                )} />
                <Button variant="outline" size="sm" type="button" disabled><Upload className="mr-2 h-4 w-4" /> Upload Document</Button>
              </div>

              <div className="space-y-2">
                 <FormField control={form.control} name="allergies" render={({ field }) => (
                  <FormItem><FormLabel>Allergies (Optional)</FormLabel><FormControl><Textarea placeholder="List any known allergies" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button variant="outline" size="sm" type="button" disabled><Upload className="mr-2 h-4 w-4" /> Upload Document</Button>
              </div>

              <div className="space-y-2">
                 <FormField control={form.control} name="currentMedications" render={({ field }) => (
                  <FormItem><FormLabel>Current Medications (Optional)</FormLabel><FormControl><Textarea placeholder="List any medications you are currently taking" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button variant="outline" size="sm" type="button" disabled><Upload className="mr-2 h-4 w-4" /> Upload Document</Button>
              </div>

              <h3 className="text-lg font-semibold border-b pb-2">System Access</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="loginId" render={({ field }) => (
                        <FormItem><FormLabel>Login ID</FormLabel><FormControl><Input placeholder="Create a unique login ID" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="password" render={({ field }) => (
                        <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="Create a strong password" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
              
              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? 'Registering...' : 'Register and Continue'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
