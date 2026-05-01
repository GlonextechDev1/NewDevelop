"use client";

import { useCallback, useEffect, useState } from "react";

/** Five steps: profile → files → categorize → metadata → review (PD-1002 / PD-1006). */
export const UPLOAD_FLOW_STEP_COUNT = 5;

export const UPLOAD_FLOW_LAST_STEP_INDEX = UPLOAD_FLOW_STEP_COUNT - 1;

export type UploadFlowStepIndex = 0 | 1 | 2 | 3 | 4;

export function isUploadFlowStepIndex(n: number): n is UploadFlowStepIndex {
  return n >= 0 && n < UPLOAD_FLOW_STEP_COUNT;
}

/**
 * Drives the upload record drawer step index. Resets to `initialStep` whenever
 * the drawer opens with a new `sessionId` so each intake session starts clean.
 */
export function useUploadFlowStepper(options: {
  open: boolean;
  sessionId: number;
  /** Defaults to 0. Use when URL already implies a profile to skip the profile gate (optional). */
  initialStep?: UploadFlowStepIndex;
}) {
  const { open, sessionId, initialStep = 0 } = options;
  const [step, setStep] = useState<UploadFlowStepIndex>(initialStep);

  useEffect(() => {
    if (!open) return;
    setStep(initialStep);
  }, [open, sessionId, initialStep]);

  const goToStep = useCallback((index: number) => {
    if (isUploadFlowStepIndex(index)) {
      setStep(index);
    }
  }, []);

  return {
    step,
    setStep,
    goToStep,
    lastStepIndex: UPLOAD_FLOW_LAST_STEP_INDEX,
  } as const;
}
