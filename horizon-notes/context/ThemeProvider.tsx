import React, { createContext, useContext, useState } from "react";
import { Theme, ThemeName, themes } from "../theme";

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (name: ThemeName) => void;
}>({
  theme: themes.light,
  setTheme: () => {},
});

export const ThemeProvider = ({ children }: any) => {
  const [themeName, setThemeName] = useState<ThemeName>("light");

  return (
    <ThemeContext.Provider
      value={{
        theme: themes[themeName],
        setTheme: setThemeName,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
