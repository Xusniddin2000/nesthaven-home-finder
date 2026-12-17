import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface PropertyExperienceValue {
  favorites: number[];
  viewed: number[];
  toggleFavorite: (id: number) => void;
  markViewed: (id: number) => void;
}

const PropertyExperienceContext = createContext<PropertyExperienceValue | null>(null);

export function PropertyExperienceProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [viewed, setViewed] = useState<number[]>([]);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }, []);

  const markViewed = useCallback((id: number) => {
    setViewed((current) => [id, ...current.filter((item) => item !== id)]);
  }, []);

  const value = useMemo(
    () => ({ favorites, viewed, toggleFavorite, markViewed }),
    [favorites, viewed, toggleFavorite, markViewed],
  );

  return <PropertyExperienceContext.Provider value={value}>{children}</PropertyExperienceContext.Provider>;
}

export function usePropertyExperience() {
  const context = useContext(PropertyExperienceContext);
  if (!context) {
    throw new Error("usePropertyExperience must be used within PropertyExperienceProvider");
  }
  return context;
}
