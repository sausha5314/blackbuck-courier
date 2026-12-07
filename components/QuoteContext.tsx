"use client";

import { createContext, useContext, useState } from "react";
import type { SpeedOption } from "@/lib/data";

interface QuoteContextValue {
  speed: SpeedOption;
  setSpeed: (speed: SpeedOption) => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [speed, setSpeed] = useState<SpeedOption>("Same-day");

  return (
    <QuoteContext.Provider value={{ speed, setSpeed }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteSpeed(): QuoteContextValue {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuoteSpeed must be used within a QuoteProvider");
  }
  return context;
}
