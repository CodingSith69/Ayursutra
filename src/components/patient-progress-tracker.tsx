'use client';

import type { TherapyStage, TherapyStageStatus } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Circle, CircleCheck, Loader } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

type PatientProgressTrackerProps = {
  stages: TherapyStage[];
};

const statusConfig: {
  [key in TherapyStageStatus]: {
    Icon: React.ElementType;
    iconClass: string;
    textClass: string;
    lineClass: string;
  };
} = {
  Completed: {
    Icon: CircleCheck,
    iconClass: 'text-primary',
    textClass: 'text-foreground',
    lineClass: 'bg-primary',
  },
  'In-Progress': {
    Icon: Loader,
    iconClass: 'text-accent animate-spin',
    textClass: 'text-accent font-semibold',
    lineClass: 'bg-accent',
  },
  Pending: {
    Icon: Circle,
    iconClass: 'text-muted-foreground/50',
    textClass: 'text-muted-foreground',
    lineClass: 'bg-border',
  },
};

export function PatientProgressTracker({ stages }: PatientProgressTrackerProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute left-5 top-0 h-full w-0.5 bg-border"
        aria-hidden="true"
      />

      <div className="space-y-8">
        <AnimatePresence>
          {stages.map((stage, index) => {
            const config = statusConfig[stage.status];
            const isCompleted = stage.status === 'Completed';

            return (
              <motion.div
                key={index}
                className="relative flex items-start gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Vertical line fill */}
                {isCompleted && (
                   <motion.div
                    className="absolute left-5 top-0 h-full w-0.5 bg-primary"
                    initial={{ height: 0 }}
                    animate={{ height: "100%" }}
                    transition={{ duration: 0.5, ease: "easeIn" }}
                   />
                )}
                
                {/* Icon */}
                <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background">
                  <config.Icon className={cn('h-7 w-7', config.iconClass)} />
                </div>
                
                <div className="pt-1.5">
                  <p className={cn('text-lg font-semibold', config.textClass)}>
                    {stage.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {stage.description}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Scheduled: {new Date(stage.scheduledDate).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
