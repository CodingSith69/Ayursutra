"use client";

import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/context/app-context";
import { PatientProgressTracker } from "@/components/patient-progress-tracker";
import { Textarea } from "@/components/ui/textarea";
import { PatientQueue } from "@/components/patient-queue";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  User,
  Calendar,
  Activity,
  Sparkles,
  MapPin,
  Building,
  Star,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { allStages } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Clock, MessageSquare, ShieldAlert, Loader2 } from "lucide-react";

function PatientDashboardSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-2">
          <CardHeader className="text-center p-8">
            <Skeleton className="h-12 w-12 rounded-full mx-auto mb-4" />
            <Skeleton className="h-8 w-3/4 mx-auto" />
            <Skeleton className="h-6 w-1/2 mx-auto mt-2" />
          </CardHeader>
          <CardContent className="p-6 md:p-10">
            <Skeleton className="h-16 w-full mb-8" />
            <div className="space-y-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-start gap-6">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="pt-1.5 flex-grow">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-2/3 mt-2" />
                    <Skeleton className="h-4 w-1/4 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-3/4 mt-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CentreAllocation({ patientId }: { patientId: number }) {
  const { toast } = useToast();
  const { practitionerCentres, assignCentreToPatient } = useAppContext();
  const [selectedTherapies, setSelectedTherapies] = React.useState<string[]>(
    []
  );
  const [selectedTime, setSelectedTime] = React.useState<string>("");
  const [reminderType, setReminderType] = React.useState<string>("");
  const [isAllocating, setIsAllocating] = React.useState(false);
  const [loadingText, setLoadingText] = React.useState("");

  const handleTherapySelection = (therapyName: string) => {
    setSelectedTherapies((prev) =>
      prev.includes(therapyName)
        ? prev.filter((t) => t !== therapyName)
        : [...prev, therapyName]
    );
  };

  const handleAllocateCentre = () => {
    // In a real app, this would filter centres based on selectedTherapies and selectedTime
    setIsAllocating(true);
    const texts = [
      "Analyzing your therapy preferences...",
      "Scanning for available centres nearby...",
      "Checking practitioner availability...",
      "Evaluating centre facilities and equipment...",
      "Matching your requirements with centre specialties...",
      "Calculating optimal travel distance...",
      "Verifying appointment slots for your preferred time...",
      "Finalizing the best match for you...",
    ];
    let textIndex = 0;
    setLoadingText(texts[textIndex]);

    const textInterval = setInterval(() => {
      textIndex++;
      if (texts[textIndex]) {
        setLoadingText(texts[textIndex]);
      }
    }, 1200);

    setTimeout(() => {
      clearInterval(textInterval);
      // In a real app, this would filter centres based on selectedTherapies and selectedTime
      const eastDelhiCentres = practitionerCentres.filter(
        (c) => c.city === "Delhi" && c.address.includes("East Delhi")
      );
      if (eastDelhiCentres.length === 0) {
        toast({
          variant: "destructive",
          title: "Allocation Failed",
          description:
            "No centers available in East Delhi for your selections.",
        });
        setIsAllocating(false);
        return;
      }
      const randomCentre =
        eastDelhiCentres[Math.floor(Math.random() * eastDelhiCentres.length)];

      assignCentreToPatient(patientId, randomCentre.centreId);

      toast({
        title: "Centre Allocated!",
        description: `You have been assigned to ${randomCentre.centreName} for the ${selectedTime} slot.`,
      });
      // No need to set isAllocating to false, as the component will unmount
    }, 10000);
  };

  return (
    <Card className="shadow-xl mt-8 max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-2xl">
          <Sparkles className="text-primary" />
          Find Your Therapy Centre
        </CardTitle>
        <CardDescription>
          Select your desired therapies and preferred time slot. AyurAI will
          find the best centre for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {isAllocating ? (
          <div className="flex flex-col items-center justify-center text-center h-64">
            <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
            <p className="text-lg font-semibold text-primary">
              AyurAI is at work...
            </p>
            <p className="text-muted-foreground transition-all duration-300">
              {loadingText}
            </p>
          </div>
        ) : (
          <>
            <div>
              <h3 className="font-semibold mb-4 text-lg">
                1. Select Therapies
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {allStages.map((stage) => (
                  <div key={stage.name} className="flex items-center space-x-2">
                    <Checkbox
                      id={stage.name}
                      onCheckedChange={() => handleTherapySelection(stage.name)}
                      checked={selectedTherapies.includes(stage.name)}
                    />
                    <Label
                      htmlFor={stage.name}
                      className="font-normal text-sm cursor-pointer"
                    >
                      {stage.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-lg">
                2. Choose Preferred Time
              </h3>
              <RadioGroup
                value={selectedTime}
                onValueChange={setSelectedTime}
                className="grid sm:grid-cols-3 gap-4"
              >
                {[
                  { value: "Morning", label: "Morning", time: "9am - 12pm" },
                  {
                    value: "Afternoon",
                    label: "Afternoon",
                    time: "12pm - 4pm",
                  },
                  { value: "Evening", label: "Evening", time: "4pm - 8pm" },
                ].map(({ value, label, time }) => (
                  <Label
                    key={value}
                    htmlFor={value}
                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 font-normal cursor-pointer transition-colors ${
                      selectedTime === value
                        ? "border-primary bg-primary/30"
                        : "border-muted bg-transparent hover:bg-primary/10"
                    }`}
                  >
                    <RadioGroupItem
                      value={value}
                      id={value}
                      className="sr-only"
                    />
                    <Clock className="mb-2 h-6 w-6" />
                    <span className="font-semibold">{label}</span>
                    <span className="text-xs text-muted-foreground">
                      {time}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-lg">
                3. Reminder Preference
              </h3>
              <RadioGroup
                value={reminderType}
                onValueChange={setReminderType}
                className="grid sm:grid-cols-3 gap-4"
              >
                {[
                  {
                    value: "SMS",
                    label: "SMS Only",
                    description: "Text message notifications",
                    icon: "📱",
                  },
                  {
                    value: "Email",
                    label: "Email Only",
                    description: "Email notifications",
                    icon: "📧",
                  },
                  {
                    value: "Both",
                    label: "Both",
                    description: "SMS + Email notifications",
                    icon: "📱📧",
                  },
                ].map(({ value, label, description, icon }) => (
                  <Label
                    key={value}
                    htmlFor={`reminder-${value}`}
                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 font-normal cursor-pointer transition-colors ${
                      reminderType === value
                        ? "border-primary bg-primary/30"
                        : "border-muted bg-transparent hover:bg-primary/10"
                    }`}
                  >
                    <RadioGroupItem
                      value={value}
                      id={`reminder-${value}`}
                      className="sr-only"
                    />
                    <span className="text-2xl mb-2">{icon}</span>
                    <span className="font-semibold">{label}</span>
                    <span className="text-xs text-muted-foreground text-center">
                      {description}
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            <Button
              onClick={handleAllocateCentre}
              className="w-full"
              size="lg"
              disabled={
                selectedTherapies.length === 0 ||
                !selectedTime ||
                !reminderType ||
                isAllocating
              }
            >
              <Sparkles className="mr-2 h-5 w-5" />
              AyurAI Smart Medical Centre Allocation
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function PatientPage() {
  const params = useParams();
  const router = useRouter();
  const {
    patients,
    getPatientById,
    loading,
    practitionerCentres,
    addFeedbackToPatient,
  } = useAppContext();
  const { toast } = useToast();
  const patientId = Number(params.id);
  const patient = getPatientById(patientId);
  const assignedCentre = patient?.centreId
    ? practitionerCentres.find((c) => c.centreId === patient.centreId)
    : null;
  const [feedback, setFeedback] = React.useState("");

  // Fix the useEffect to properly sync with global state
  useEffect(() => {
    setFeedback(patient?.feedback || "");
  }, [patient?.feedback]);

  const handleFeedbackSubmit = () => {
    if (!feedback.trim()) return;

    addFeedbackToPatient(patientId, feedback);
    toast({
      title: "Feedback Submitted!",
      description: "Your practitioner has been notified.",
    });
  };

  const completedStages = patient
    ? patient.stages.filter((s) => s.status === "Completed").length
    : 0;
  const totalStages = patient ? patient.stages.length : 0;
  const progressPercentage =
    totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;

  if (loading) {
    return <PatientDashboardSkeleton />;
  }

  if (!patient) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Patient not found</h1>
        <p className="text-muted-foreground">
          The patient you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {patient.centreId && assignedCentre ? (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <Card className="shadow-xl">
              <CardHeader className="text-center bg-muted/50 rounded-t-lg p-8">
                <Activity className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle className="text-3xl font-bold font-headline">
                  Your Wellness Journey
                </CardTitle>
                <CardDescription className="text-lg">
                  Real-time tracking of your Panchakarma therapy
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 md:p-10">
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-lg">Overall Progress</h3>
                    <span className="font-bold text-primary text-lg">
                      {progressPercentage}% Complete
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="w-full h-3" />
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 my-8 p-4 bg-background rounded-lg border">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-primary" />
                    <span className="font-semibold">{patient.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="w-5 h-5" />
                    <span>
                      Start Date:{" "}
                      {new Date(patient.therapyStartDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="mb-8 p-4 border rounded-lg">
                  <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                    <Building className="text-primary" />
                    Assigned Centre
                  </h3>
                  <p className="font-bold text-xl">
                    {assignedCentre.centreName}
                  </p>
                  <p className="text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {assignedCentre.address}
                  </p>
                </div>
                <PatientProgressTracker stages={patient.stages} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <PatientQueue allPatients={patients} currentPatientId={patientId} />

            {/* Precautions Card */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                  <ShieldAlert className="text-primary" />
                  Practitioner's Precautions
                </CardTitle>
                <CardDescription>
                  Important instructions from your practitioner.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {patient.precautions ? (
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {patient.precautions}
                  </p>
                ) : (
                  <p className="text-muted-foreground">
                    No precautions have been added yet.
                  </p>
                )}
              </CardContent>
            </Card>
            {/* Feedback Card */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                  <MessageSquare className="text-primary" />
                  Submit Feedback
                </CardTitle>
                <CardDescription>
                  Share your experience with your practitioner.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="How are you feeling? Any concerns?"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={4}
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button onClick={handleFeedbackSubmit} disabled={!feedback} className="flex-1">
                    Send Feedback
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => router.push("/patient/feedback")}
                    className="flex-1 flex items-center gap-2"
                  >
                    <Star className="w-4 h-4" />
                    Rate Experience
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <CentreAllocation patientId={patientId} />
      )}
    </div>
  );
}
