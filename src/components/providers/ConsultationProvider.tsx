"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CONSULTATION_FORM_ID } from "@/data/contact";

type ConsultationContextValue = {
  /** Id of the selected service option (matches `serviceOptions[].id`). */
  service: string | null;
  setService: (id: string | null) => void;
  /**
   * Pre-selects a service and brings the consultation form into view.
   * Used by the "Diskusikan Kebutuhan Ini" button in each service modal.
   */
  startConsultation: (serviceId: string) => void;
};

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

/**
 * Shares the selected service between the service cards (which live in the
 * Services section) and the contact form (which lives in the Contact section).
 */
export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<string | null>(null);

  const startConsultation = useCallback((serviceId: string) => {
    setService(serviceId);

    // Wait for the modal's exit animation to release its scroll lock.
    window.setTimeout(() => {
      const form = document.getElementById(CONSULTATION_FORM_ID);
      if (!form) return;
      form.scrollIntoView({ behavior: "smooth", block: "center" });

      // Short highlight so the visitor sees where they landed.
      form.classList.remove("form-flash");
      void form.offsetWidth; // restart the animation if it is already running
      form.classList.add("form-flash");
      window.setTimeout(() => form.classList.remove("form-flash"), 1600);
    }, 320);
  }, []);

  const value = useMemo(
    () => ({ service, setService, startConsultation }),
    [service, startConsultation],
  );

  return <ConsultationContext value={value}>{children}</ConsultationContext>;
}

export function useConsultation(): ConsultationContextValue {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error("useConsultation must be used inside <ConsultationProvider>");
  }
  return context;
}
