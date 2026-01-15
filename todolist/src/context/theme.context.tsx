import React, { useContext } from "react";

export type Theme = "default" | "yellow" | "pink" | "red" | "black";

interface ThemeContextType {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

const themeContext = React.createContext<ThemeContextType>({} as ThemeContextType);

export default themeContext;
