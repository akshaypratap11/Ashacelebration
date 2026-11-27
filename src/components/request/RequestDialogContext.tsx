// src/components/request/RequestDialogContext.tsx
"use client";

import React, { createContext, useContext, useState, useCallback, Suspense, lazy } from "react";
import type { Locale } from "@/data/site-content";
import type { OpenRequestOptions, RequestFormData } from "./types";

// Lazy-load the heavy dialog component on first open
const LazyRequestDialog = lazy(() =>
  import("./RequestDialog").then((mod) => ({ default: mod.RequestDialog }))
);

interface RequestDialogContextValue {
  openRequest: (options?: OpenRequestOptions) => void;
  closeRequest: () => void;
  isOpen: boolean;
  // Backward compatibility alias for any remaining references
  openDrawer: (options?: any) => void;
  closeDrawer: () => void;
}

const RequestDialogContext = createContext<RequestDialogContextValue>({
  openRequest: () => {},
  closeRequest: () => {},
  isOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

const DEFAULT_FORM_DATA: RequestFormData = {
  kind: "marriage_lawn",
  eventType: "",
  eventDate: "",
  slot: undefined,
  guests: undefined,
  dateFlexible: false,
  selectedAddons: [],
  checkIn: "",
  checkOut: "",
  adults: 2,
  children: 0,
  rooms: 1,
  roomTypeSlug: undefined,
  name: "",
  phone: "",
  email: "",
  message: "",
  website: "",
  consent: false,
  turnstileToken: undefined,
};

export function RequestDialogProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [prefill, setPrefill] = useState<OpenRequestOptions | null>(null);

  // In-memory session persistence
  const [savedFormData, setSavedFormData] = useState<RequestFormData>(DEFAULT_FORM_DATA);

  const openRequest = useCallback((options?: OpenRequestOptions) => {
    if (options) {
      setPrefill(options);
    } else {
      setPrefill(null);
    }
    setHasOpenedOnce(true);
    setIsOpen(true);
  }, []);

  const closeRequest = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Backward compatibility helper mapping old drawer options
  const openDrawer = useCallback(
    (options?: { interest?: string; eventType?: string; message?: string }) => {
      let mappedKind: OpenRequestOptions["kind"] = "marriage_lawn";
      if (options?.interest === "party-lawn" || options?.interest === "party_lawn") {
        mappedKind = "party_lawn";
      } else if (options?.interest === "hotel") {
        mappedKind = "hotel";
      } else if (options?.interest === "marriage-lawn" || options?.interest === "marriage_lawn") {
        mappedKind = "marriage_lawn";
      }

      openRequest({
        kind: mappedKind,
        eventType: options?.eventType,
        message: options?.message,
      });
    },
    [openRequest]
  );

  return (
    <RequestDialogContext.Provider
      value={{
        openRequest,
        closeRequest,
        isOpen,
        openDrawer,
        closeDrawer: closeRequest,
      }}
    >
      {children}

      {hasOpenedOnce && (
        <Suspense fallback={null}>
          <LazyRequestDialog
            isOpen={isOpen}
            onClose={closeRequest}
            locale={locale}
            prefill={prefill}
            savedFormData={savedFormData}
            onSaveFormData={setSavedFormData}
          />
        </Suspense>
      )}
    </RequestDialogContext.Provider>
  );
}

export function useRequestDialog() {
  return useContext(RequestDialogContext);
}

// Backward-compatible hook alias
export function useEnquiryDrawer() {
  const ctx = useContext(RequestDialogContext);
  return {
    openDrawer: ctx.openDrawer,
    closeDrawer: ctx.closeDrawer,
  };
}
