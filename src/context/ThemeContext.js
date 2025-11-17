import { createContext } from "react";

export const ThemeContext = createContext({
  theme: "light",          // Safe default value
  toggleTheme: () => {},   // No-op fallback
});
