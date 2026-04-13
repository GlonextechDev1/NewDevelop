"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface OverlayState {
  /** ID of the currently open overlay, or `null` if none is visible. */
  activeId: string | null;
  /** Arbitrary data payload passed to the overlay when it opens. */
  data: unknown;
}

interface OverlayContextValue {
  activeId: string | null;
  data: unknown;
  open: (id: string, payload?: unknown) => void;
  close: () => void;
  isOpen: (id: string) => boolean;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OverlayState>({
    activeId: null,
    data: null,
  });

  const open = useCallback((id: string, payload?: unknown) => {
    setState({ activeId: id, data: payload ?? null });
  }, []);

  const close = useCallback(() => {
    setState({ activeId: null, data: null });
  }, []);

  const isOpen = useCallback(
    (id: string) => state.activeId === id,
    [state.activeId],
  );

  const value = useMemo(
    () => ({ activeId: state.activeId, data: state.data, open, close, isOpen }),
    [state, open, close, isOpen],
  );

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlay() {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error("useOverlay must be used within an OverlayProvider");
  }
  return ctx;
}
