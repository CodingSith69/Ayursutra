'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { redirect, useRouter } from 'next/navigation';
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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useAppContext } from '@/context/app-context';
import { allStages } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, PlusCircle, Trash2, Hospital } from 'lucide-react';
import { practitionerCentreSchema } from '@/lib/types';


type FormValues = z.infer<typeof practitionerCentreSchema>;

export default function PractitionerRegisterPage() {
  const router = useRouter();
  const { addPractitionerCentre } = useAppContext();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(practitionerCentreSchema),
    defaultValues: {
      centreName: '',
      registrationNumber: '',
      contactPerson: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      phoneNumber: '',
      email: '',
      website: '',
      loginId: '',
      password: '',
      practitioners: [
        {
          name: '',
          qualification: '',
          specialization: '',
          experienceYears: 0,
          capacityPerDay: 8,
        },
      ],
      therapies: [],
      averageSessionDuration: 60,
      costPerSession: 1500,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'practitioners',
  });

  async function onSubmit(values: FormValues) {
    await addPractitionerCentre(values);

    toast({
      title: 'Centre Registered',
      description: `Welcome, ${values.centreName}! Your centre has been successfully registered.`,
    });

    router.push(`/login?role=practitioner&id=${values.loginId}`);
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Hospital className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl font-bold font-headline">
                Register Your Centre
              </CardTitle>
              <CardDescription>
                Fill in the details to onboard your practice onto the platform.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <h3 className="text-lg font-semibold border-b pb-2">Centre Details</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="centreName" render={({ field }) => (
                  <FormItem><FormLabel>Centre Name</FormLabel><FormControl><Input placeholder="e.g., Kerala Ayurveda Wellness Clinic" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="registrationNumber" render={({ field }) => (
                  <FormItem><FormLabel>Registration Number (AYUSH/NABH)</FormLabel><FormControl><Input placeholder="e.g., AYUSH-DEL-2023-091" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Centre Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select a centre type" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="Clinic">Clinic</SelectItem>
                        <SelectItem value="Wellness Centre">Wellness Centre</SelectItem>
                        <SelectItem value="Hospital">Hospital</SelectItem>
                        <SelectItem value="Independent Practitioner">Independent Practitioner</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="contactPerson" render={({ field }) => (
                  <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input placeholder="e.g., Dr. Ramesh Sharma" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              
              <h3 className="text-lg font-semibold border-b pb-2">Location & Contact</h3>
              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input placeholder="12-B, Vikas Marg..." {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <div className="grid md:grid-cols-3 gap-6">
                <FormField control={form.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="state" render={({ field }) => ( <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="pincode" render={({ field }) => ( <FormItem><FormLabel>Pincode</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <FormField control={form.control} name="phoneNumber" render={({ field }) => ( <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="website" render={({ field }) => ( <FormItem><FormLabel>Website (Optional)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>

              <h3 className="text-lg font-semibold border-b pb-2">Services / Therapies</h3>
               <FormField control={form.control} name="therapies" render={() => (
                  <FormItem>
                    <FormDescription>Select all therapies offered at your centre.</FormDescription>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {allStages.map(stage => (
                        <FormField key={stage.name} control={form.control} name="therapies" render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(stage.name)}
                                onCheckedChange={checked => {
                                  return checked
                                    ? field.onChange([...field.value, stage.name])
                                    : field.onChange(field.value?.filter(value => value !== stage.name));
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">{stage.name}</FormLabel>
                          </FormItem>
                        )} />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />

              <h3 className="text-lg font-semibold border-b pb-2">Practitioner Details</h3>
              <div className="space-y-6">
                {fields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-lg relative space-y-4">
                     <h4 className="font-medium">Practitioner {index + 1}</h4>
                     <div className="grid md:grid-cols-2 gap-6">
                      <FormField control={form.control} name={`practitioners.${index}.name`} render={({ field }) => ( <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Dr. John Doe" {...field} /></FormControl><FormMessage /></FormItem> )} />
                      <FormField control={form.control} name={`practitioners.${index}.qualification`} render={({ field }) => ( <FormItem><FormLabel>Qualification</FormLabel><FormControl><Input placeholder="BAMS, MD" {...field} /></FormControl><FormMessage /></FormItem> )} />
                      <FormField control={form.control} name={`practitioners.${index}.specialization`} render={({ field }) => ( <FormItem><FormLabel>Specialization</FormLabel><FormControl><Input placeholder="General Panchakarma" {...field} /></FormControl><FormMessage /></FormItem> )} />
                       <FormField control={form.control} name={`practitioners.${index}.experienceYears`} render={({ field }) => ( <FormItem><FormLabel>Experience (Years)</FormLabel><FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} /></FormControl><FormMessage /></FormItem> )} />
                       <FormField control={form.control} name={`practitioners.${index}.capacityPerDay`} render={({ field }) => ( <FormItem><FormLabel>Capacity Per Day</FormLabel><FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} /></FormControl><FormMessage /></FormItem> )} />
                     </div>
                     {fields.length > 1 && <Button type="button" variant="destructive" size="sm" className="absolute top-2 right-2" onClick={() => remove(index)}><Trash2 /></Button>}
                  </div>
                ))}
                 <Button type="button" variant="outline" size="sm" onClick={() => append({ name: '', qualification: '', specialization: '', experienceYears: 0, capacityPerDay: 8 })}><PlusCircle className="mr-2"/> Add Another Practitioner</Button>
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


              <Button type="submit" size="lg" className="w-full" onClick={() => redirect("/login?role=practitioner")} disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? 'Registering Centre...' : 'Register Centre'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
