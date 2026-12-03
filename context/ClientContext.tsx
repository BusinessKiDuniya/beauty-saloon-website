"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  Suspense
} from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import {
  ClientProfile,
  getClient,
  getAllClients,
  DEFAULT_CLIENT_ID
} from "@/data/clients";

export interface BookingPrefill {
  service?: string;
  artist?: string;
  day?: string;
  note?: string;
}

interface ClientContextType {
  client: ClientProfile;
  clientId: string;
  setClient: (id: string) => void;
  allClients: ReturnType<typeof getAllClients>;
  getShareUrl: (id?: string) => string;
  isCustomClient: boolean;
  isBookingOpen: boolean;
  bookingPrefill: BookingPrefill;
  openBookingModal: (prefill?: BookingPrefill) => void;
  closeBookingModal: () => void;
}

const ClientContext = createContext<ClientContextType>({
  client: getClient(DEFAULT_CLIENT_ID),
  clientId: DEFAULT_CLIENT_ID,
  setClient: () => {},
  allClients: getAllClients(),
  getShareUrl: () => "",
  isCustomClient: false,
  isBookingOpen: false,
  bookingPrefill: {},
  openBookingModal: () => {},
  closeBookingModal: () => {}
});

function ClientProviderInner({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const urlParamClient =
    searchParams.get("client") ||
    searchParams.get("id") ||
    searchParams.get("salon");

  const [storedId, setStoredId] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("active_salon_client_id") || DEFAULT_CLIENT_ID;
    }
    return DEFAULT_CLIENT_ID;
  });

  // Derive activeId directly from URL param first, avoiding synchronous setState in useEffect
  const activeId = (urlParamClient || storedId || DEFAULT_CLIENT_ID).toLowerCase().trim();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  // Sync external localStorage when URL param changes
  useEffect(() => {
    if (urlParamClient && typeof window !== "undefined") {
      localStorage.setItem("active_salon_client_id", urlParamClient.toLowerCase().trim());
    }
  }, [urlParamClient]);

  const setClient = useCallback(
    (newId: string) => {
      const normalized = newId.toLowerCase().trim();
      setStoredId(normalized);
      if (typeof window !== "undefined") {
        localStorage.setItem("active_salon_client_id", normalized);
        const params = new URLSearchParams(window.location.search);
        params.set("client", normalized);
        const newUrl = `${pathname}?${params.toString()}`;
        router.replace(newUrl, { scroll: false });
      }
    },
    [pathname, router]
  );

  const openBookingModal = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill || {});
    setIsBookingOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  const client = getClient(activeId);
  const allClients = getAllClients();

  const getShareUrl = useCallback(
    (id?: string) => {
      const targetId = id || activeId;
      if (typeof window !== "undefined") {
        return `${window.location.origin}/?client=${targetId}`;
      }
      return `/?client=${targetId}`;
    },
    [activeId]
  );

  return (
    <ClientContext.Provider
      value={{
        client,
        clientId: activeId,
        setClient,
        allClients,
        getShareUrl,
        isCustomClient: activeId !== DEFAULT_CLIENT_ID,
        isBookingOpen,
        bookingPrefill,
        openBookingModal,
        closeBookingModal
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}

export function ClientProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <ClientContext.Provider
          value={{
            client: getClient(DEFAULT_CLIENT_ID),
            clientId: DEFAULT_CLIENT_ID,
            setClient: () => {},
            allClients: getAllClients(),
            getShareUrl: () => "",
            isCustomClient: false,
            isBookingOpen: false,
            bookingPrefill: {},
            openBookingModal: () => {},
            closeBookingModal: () => {}
          }}
        >
          {children}
        </ClientContext.Provider>
      }
    >
      <ClientProviderInner>{children}</ClientProviderInner>
    </Suspense>
  );
}

export function useClient() {
  return useContext(ClientContext);
}
