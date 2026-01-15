import React, { useState } from "react";
import themeContext, { type Theme } from "./theme.context";
interface ThemeProviderProp {
  children: React.ReactNode;
}

const ThemeProvider = ({ children }: ThemeProviderProp) => {

      const [theme,setTheme] = useState<Theme>("default")


  
  return (
     <themeContext.Provider value={{theme,setTheme}}>
    {children}
  </themeContext.Provider>
  )
};

export default ThemeProvider;
