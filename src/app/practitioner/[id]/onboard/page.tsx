'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter, useParams } from 'next/navigation';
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
import { useAppContext } from '@/context/app-context';
import { allStages, TherapyStage } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { UserPlus } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Patient name must be at least 2 characters.',
  }),
  therapyStartDate: z.string().refine(val => !isNaN(Date.parse(val)), {
    message: 'Please enter a valid date.',
  }),
  selectedStages: z
    .array(z.string())
    .refine(value => value.some(item => item), {
      message: 'You have to select at least one stage.',
    }),
});

export default function OnboardPatientPage() {
  const router = useRouter();
  const params = useParams();
  const practitionerId = params.id as string;
  const { onboardPatient, getPractitionerCentreByLogin } = useAppContext();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      therapyStartDate: new Date().toISOString().split('T')[0],
      selectedStages: [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const centre = getPractitionerCentreByLogin(practitionerId);
    if (!centre) {
      toast({
        title: 'Error',
        description: 'Could not find practitioner center.',
        variant: 'destructive',
      });
      return;
    }

    const newPatientStages: TherapyStage[] = allStages
      .filter(stage => values.selectedStages.includes(stage.name))
      .map(stage => ({
        ...stage,
        status: 'Pending',
        scheduledDate: values.therapyStartDate, 
      }));

    await onboardPatient({
      name: values.name,
      therapyStartDate: values.therapyStartDate,
      stages: newPatientStages,
      centreId: centre.centreId,
    });

    toast({
      title: 'Patient Onboarded',
      description: `${values.name} has been successfully added.`,
    });

    router.push(`/practitioner/${practitionerId}`);
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-4">
            <UserPlus className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl font-bold font-headline">
                Onboard New Patient
              </CardTitle>
              <CardDescription>
                Fill in the details to add a new patient to the system.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter patient's full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="therapyStartDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Therapy Start Date</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="selectedStages"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">
                        Panchakarma Stages
                      </FormLabel>
                      <FormDescription>
                        Select the stages to be performed for this patient.
                      </FormDescription>
                    </div>
                    {allStages.map(stage => (
                      <FormField
                        key={stage.name}
                        control={form.control}
                        name="selectedStages"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={stage.name}
                              className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(stage.name)}
                                  onCheckedChange={checked => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          stage.name,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            value => value !== stage.name
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal w-full">
                                <div className="flex items-center justify-between">
                                  <span>{stage.name}</span>
                                  <span className="text-sm text-muted-foreground">{stage.description}</span>
                                </div>
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Adding Patient...' : 'Add Patient'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
