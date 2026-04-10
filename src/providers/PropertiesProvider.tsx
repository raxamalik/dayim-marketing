import { createContext, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Property } from "@/data/properties";
import { fetchSheetProperties } from "@/lib/googleSheets";

type PropertiesContextValue = {
  properties: Property[];
  isFetching: boolean;
};

const PropertiesContext = createContext<PropertiesContextValue | null>(null);

export function PropertiesProvider({ children }: { children: React.ReactNode }) {
  const query = useQuery({
    queryKey: ["properties"],
    queryFn: async () => {
      try {
        return await fetchSheetProperties();
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load properties from Google Sheets", error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  return (
    <PropertiesContext.Provider
      value={{
        properties: query.data ?? [],
        isFetching: query.isFetching,
      }}
    >
      {children}
    </PropertiesContext.Provider>
  );
}

export function useProperties() {
  const ctx = useContext(PropertiesContext);
  if (!ctx) {
    throw new Error("useProperties must be used within PropertiesProvider");
  }
  return ctx;
}

