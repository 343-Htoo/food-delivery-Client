import { createContext, useState } from "react";
import {themes} from "../theme";

const themeContext = createContext();

export const ThemeProvider = ({children}) => {
    const [currentTheme , setCurrentTheme] = useState('light');

    const theme = themes[currentTheme];

    return (
        <themeContext.Provider value={{theme, currentTheme, setCurrentTheme}}>
            {children}
        </themeContext.Provider>
    )
}

// Custom hook for easy use
export const useTheme = () => useContext(themeContext);