import { createContext, ReactNode, useContext, useMemo, useState } from "react";

export const INITIAL_SELECTED_DATE_KEY = "2026-03-11";

type SelectedDateContextValue = {
  selectedDateKey: string;
  setSelectedDateKey: (dateKey: string) => void;
};

const SelectedDateContext = createContext<SelectedDateContextValue | null>(null);

export function SelectedDateProvider({ children }: { children: ReactNode }) {
  const [selectedDateKey, setSelectedDateKey] = useState(INITIAL_SELECTED_DATE_KEY);

  const value = useMemo(
    () => ({ selectedDateKey, setSelectedDateKey }),
    [selectedDateKey],
  );

  return (
    <SelectedDateContext.Provider value={value}>
      {children}
    </SelectedDateContext.Provider>
  );
}

export function useSelectedDate() {
  const context = useContext(SelectedDateContext);

  if (!context) {
    throw new Error("useSelectedDate must be used within SelectedDateProvider");
  }

  return context;
}
