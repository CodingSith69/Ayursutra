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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { allCentres, PanchakarmaCentre } from '@/lib/centres';
import { useToast } from '@/hooks/use-toast';
import { UserPlus } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Your name must be at least 2 characters.',
  }),
  centreId: z.string().nonempty({ message: 'Please select a centre.' }),
  selectedStages: z
    .array(z.string())
    .refine(value => value.some(item => item), {
      message: 'You have to select at least one therapy.',
    }),
});

export default function PatientOnboardPage() {
  const router = useRouter();
  const { addPatient } = useAppContext();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      centreId: '',
      selectedStages: [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const selectedCentre = allCentres.find(c => c.centreId === values.centreId);

    const newPatientStages: TherapyStage[] = allStages
      .filter(stage => values.selectedStages.includes(stage.name))
      .map(stage => ({
        ...stage,
        status: 'Pending',
        scheduledDate: new Date().toISOString().split('T')[0],
      }));

    const newPatient = await addPatient({
      name: values.name,
      therapyStartDate: new Date().toISOString().split('T')[0],
      stages: newPatientStages,
      centre: selectedCentre,
    });

    toast({
      title: 'Onboarding Complete!',
      description: `Welcome, ${values.name}! Your journey begins now.`,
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
                Start Your Wellness Journey
              </CardTitle>
              <CardDescription>
                Fill in your details to begin your Panchakarma therapy.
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
                    <FormLabel>Your Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="centreId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Choose a Centre</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a wellness centre" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {allCentres.map(centre => (
                           <SelectItem key={centre.centreId} value={centre.centreId}>
                             {centre.centreName} - {centre.city}, {centre.state}
                           </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
                        Select Therapies
                      </FormLabel>
                      <FormDescription>
                        Choose the therapies you are interested in.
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
                 {form.formState.isSubmitting ? 'Starting your journey...' : 'Submit & View Plan'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
