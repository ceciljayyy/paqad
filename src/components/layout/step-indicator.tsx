import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface Step {
  label: string;
  description?: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export function StepIndicator({ steps, currentStep, className }: StepIndicatorProps) {
  return (
    <ol className={cn("grid gap-3 sm:grid-cols-4", className)}>
      {steps.map((step, index) => {
        const completed = index < currentStep;
        const active = index === currentStep;

        return (
          <li key={step.label} className="flex gap-3 rounded-lg border border-border bg-card p-3">
            <span
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm font-semibold",
                completed && "border-primary bg-primary text-primary-foreground",
                active && "border-primary text-primary",
                !completed && !active && "border-border text-muted-foreground",
              )}
            >
              {completed ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
            </span>
            <span>
              <span className="block text-sm font-semibold">{step.label}</span>
              {step.description ? (
                <span className="text-xs leading-5 text-muted-foreground">{step.description}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
