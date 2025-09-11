"use client";

import { useParams } from "next/navigation";
import { useAppContext } from "@/context/app-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect } from "react";
import {
  User,
  MessageSquare,
  ShieldAlert,
  ArrowLeft,
  Save,
} from "lucide-react";
import Link from "next/link";
import { PatientProgressTracker } from "@/components/patient-progress-tracker";

export default function PractitionerPatientView() {
  const params = useParams();
  const { toast } = useToast();
  const { getPatientById, addPrecautionsToPatient } = useAppContext();

  const patientId = Number(params.patientId);
  const practitionerId = params.id;
  const patient = getPatientById(patientId);

  const [precautions, setPrecautions] = React.useState("");

  useEffect(() => {
    setPrecautions(patient?.precautions || "");
  }, [patient?.precautions]);

  const handleSavePrecautions = () => {
    addPrecautionsToPatient(patientId, precautions);
    toast({
      title: "Precautions Saved!",
      description: "The patient will be notified of the changes.",
    });
  };

  if (!patient) {
    return (
      <div className="container mx-auto py-8 text-center">
        Patient not found.
      </div>
    );
  }

  // ...existing code...
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button asChild variant="outline">
          <Link href={`/practitioner/${practitionerId}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Patient Details */}
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline text-2xl">
              <User className="text-primary" />
              {patient.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PatientProgressTracker stages={patient.stages} />
          </CardContent>
          <CardFooter>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/patient/${patient.id}`} target="_blank">
                View Patient's Dashboard
              </Link>
            </Button>
          </CardFooter>
        </Card>

        {/* Right Column: Precautions and Feedback */}
        <div className="space-y-8">
          <Card className="shadow-xl sticky top-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <ShieldAlert className="text-primary" />
                Add/Edit Precautions
              </CardTitle>
              <CardDescription>
                Provide instructions and precautions for the patient.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="e.g., Avoid cold foods, get plenty of rest..."
                value={precautions}
                onChange={(e) => setPrecautions(e.target.value)}
                rows={8}
              />
              <Button onClick={handleSavePrecautions} className="w-full">
                <Save className="mr-2 h-5 w-5" />
                Save Precautions
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                <MessageSquare className="text-primary" />
                Patient Feedback
              </CardTitle>
              <CardDescription>
                Latest feedback submitted by the patient.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {patient.feedback ? (
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {patient.feedback}
                </p>
              ) : (
                <p className="text-muted-foreground">
                  No feedback has been submitted yet.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
