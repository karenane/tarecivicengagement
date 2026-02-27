import React, { createContext, useContext, useState, ReactNode } from "react";
import { UserProfile } from "@/types";

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  isOnboarded: boolean;
  setIsOnboarded: (v: boolean) => void;
  hasSplashed: boolean;
  setHasSplashed: (v: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [hasSplashed, setHasSplashed] = useState(false);

  return (
    <AppContext.Provider value={{ user, setUser, isOnboarded, setIsOnboarded, hasSplashed, setHasSplashed }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
