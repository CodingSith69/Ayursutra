"use client";

import { useAppContext } from "@/context/app-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Clock, CheckCircle2, Loader } from "lucide-react";
import type { Patient, TherapyStageStatus } from "@/lib/data";

type PatientQueueProps = {
  allPatients: Patient[];
  currentPatientId: number;
};

const statusDisplay: {
  [key in TherapyStageStatus]: {
    icon: React.ElementType;
    label: string;
    badgeClass: string;
  };
} = {
  "In-Progress": {
    icon: Loader,
    label: "In Treatment",
    badgeClass: "bg-accent text-accent-foreground animate-pulse",
  },
  Completed: {
    icon: CheckCircle2,
    label: "Finished",
    badgeClass: "bg-primary/70",
  },
  Pending: {
    icon: Clock,
    label: "Waiting",
    badgeClass: "bg-muted text-muted-foreground",
  },
};

// Helper function to format minutes to hours and minutes
const formatWaitTime = (totalMinutes: number): string => {
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (minutes === 0) {
    return `${hours} ${hours === 1 ? "hour" : "hours"}`;
  }

  return `${hours}h ${minutes}m`;
};

export function PatientQueue({
  allPatients,
  currentPatientId,
}: PatientQueueProps) {
  const { getEstimatedWaitTime, getPatientById, getPatientsByCentre } =
    useAppContext();
  const currentPatient = getPatientById(currentPatientId);
  if (!currentPatient || !currentPatient.centreId) return null;

  const estimatedWaitTime = getEstimatedWaitTime(currentPatientId);
  const centrePatients = getPatientsByCentre(currentPatient.centreId);

  const isPatientWaiting = currentPatient?.stages.some(
    (s) => s.status === "Pending"
  );
  
  const isPatientInProgress = currentPatient?.stages.some(
    (s) => s.status === "In-Progress"
  );

  const patientsInProgress = centrePatients.filter((p) =>
    p.stages.some((s) => s.status === "In-Progress")
  );
  const waitingPatients = centrePatients.filter(
    (p) =>
      !patientsInProgress.includes(p) &&
      p.stages.some((s) => s.status === "Pending") &&
      p.id !== currentPatientId
  );

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 font-headline text-2xl">
          <Clock className="text-primary" />
          Live Queue
        </CardTitle>
        <CardDescription>
          Status of patients at your assigned centre.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {(isPatientWaiting || isPatientInProgress) && (
          <div className={`p-4 rounded-lg text-center ${
            isPatientInProgress 
              ? "bg-green-100 border border-green-300" 
              : "bg-primary/10"
          }`}>
            <p className={`font-semibold ${
              isPatientInProgress ? "text-green-700" : "text-primary"
            }`}>
              {isPatientInProgress ? "Your Status" : "Time Until Your Turn"}
            </p>
            <p className={`text-3xl font-bold font-headline ${
              isPatientInProgress ? "text-green-800" : ""
            }`}>
              {isPatientInProgress ? "IN PROCESS" : formatWaitTime(estimatedWaitTime)}
            </p>
            {isPatientInProgress && (
              <p className="text-sm text-green-600 mt-1">
                {currentPatient.stages.find(s => s.status === "In-Progress")?.name}
              </p>
            )}
          </div>
        )}

        <div>
          <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
            <Loader className="w-5 h-5 text-accent animate-spin" />
            In Treatment
          </h3>
          <div className="space-y-3">
            {patientsInProgress.length > 0 ? (
              patientsInProgress.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 bg-background rounded-md"
                >
                  <span className="font-medium flex items-center gap-2">
                    <User className="w-4 h-4" /> {p.name}
                  </span>
                  <Badge className={statusDisplay["In-Progress"].badgeClass}>
                    {p.stages.find((s) => s.status === "In-Progress")?.name}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground p-3">
                No patients are currently in a session.
              </p>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-muted-foreground" />
            Waiting Next
          </h3>
          <div className="space-y-3">
            {waitingPatients.length > 0 ? (
              waitingPatients.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 bg-background rounded-md"
                >
                  <span className="font-medium flex items-center gap-2">
                    <User className="w-4 h-4" /> {p.name}
                  </span>
                  <Badge variant="secondary">Waiting</Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground p-3">
                The waiting queue is empty.
              </p>
            )}
            {waitingPatients.length > 3 && (
              <p className="text-sm text-center text-muted-foreground pt-2">
                + {waitingPatients.length - 3} more waiting
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
