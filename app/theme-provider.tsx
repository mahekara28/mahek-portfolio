"use client";

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";

const Appearance = createContext<{ isDark: boolean; toggleTheme: () => void }>({
  isDark: true,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The layout stays mounted across folder navigation. Each new document
  // starts with the same graphite theme as the server-rendered HTML.
  const [isDark, setDark] = useState(true);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <Appearance.Provider value={{ isDark, toggleTheme: () => setDark(current => !current) }}>
      {children}
    </Appearance.Provider>
  );
}

export function useTheme() {
  return useContext(Appearance);
}
