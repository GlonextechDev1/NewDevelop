"use client";

import { useCallback, useRef, useState } from "react";

/* ── Source types ─────────────────────────────────────────────────────── */

export type CreateProfileSource =
  | "vault-header"
  | "empty-state"
  | "dashboard"
  | "vault-quick-action"
  | "incomplete-banner"
  | "fab";

export type CreateProfileFlowState = "idle" | "open" | "completing";

/* ── Analytics event ──────────────────────────────────────────────────── */

export interface CreateProfileEvent {
  source: CreateProfileSource;
  timestamp: number;
}

/* ── Hook options ─────────────────────────────────────────────────────── */

export interface UseCreateProfileFlowOptions {
  onTrigger?: (event: CreateProfileEvent) => void;
  onClose?: () => void;
  onComplete?: () => void;
}

/* ── Return type ──────────────────────────────────────────────────────── */

export interface CreateProfileFlowControls {
  openCreateProfileFlow: (source: CreateProfileSource) => void;
  closeFlow: () => void;
  completeFlow: () => void;
  flowState: CreateProfileFlowState;
  source: CreateProfileSource | null;
  isOpen: boolean;
}

/* ── Hook ─────────────────────────────────────────────────────────────── */

export function useCreateProfileFlow(
  options: UseCreateProfileFlowOptions = {},
): CreateProfileFlowControls {
  const { onTrigger, onClose, onComplete } = options;

  const [flowState, setFlowState] = useState<CreateProfileFlowState>("idle");
  const [source, setSource] = useState<CreateProfileSource | null>(null);

  const onTriggerRef = useRef(onTrigger);
  onTriggerRef.current = onTrigger;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const openCreateProfileFlow = useCallback(
    (triggerSource: CreateProfileSource) => {
      setSource(triggerSource);
      setFlowState("open");

      onTriggerRef.current?.({
        source: triggerSource,
        timestamp: Date.now(),
      });
    },
    [],
  );

  const closeFlow = useCallback(() => {
    setFlowState("idle");
    setSource(null);
    onCloseRef.current?.();
  }, []);

  const completeFlow = useCallback(() => {
    setFlowState("completing");

    onCompleteRef.current?.();

    setFlowState("idle");
    setSource(null);
  }, []);

  return {
    openCreateProfileFlow,
    closeFlow,
    completeFlow,
    flowState,
    source,
    isOpen: flowState === "open",
  };
}
