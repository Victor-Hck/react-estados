import { ReactNode, createContext, useContext, useEffect, useState } from "react";
import { ThemeContextt } from "../types/Theme";
const STORAGE_KEY = "themeContextKey";

export const ThemeContext = createContext<ThemeContextt | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode; }) => {
    const [theme, setTheme] = useState(
        localStorage.getItem(STORAGE_KEY) || "light"
    );

    useEffect(() => {
        if(theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);
    return(
        <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);