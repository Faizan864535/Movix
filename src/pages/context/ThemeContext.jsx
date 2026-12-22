import {createContext , useEffect,  useContext, useState } from "react";
const ThemeContext = createContext(null);

const STORAGE_KEY = "movix-theme";

    const getInitialTheme = () => {
        const stored = localStorage.getItem(STORAGE_KEY)
        if(stored === "light" || stored === "dark") return stored;
        
        const prefersLight = 
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme)")
        return prefersLight ? "light" : "dark"
    }
    
    export const ThemeProvider = ({children}) => {
        const [theme , setTheme] = useState(getInitialTheme);
        
    useEffect(() => {
        document.documentElement.setAttribute("data-theme" , theme);
        localStorage.setItem(STORAGE_KEY , theme);
    }, [theme]);    
    
    useEffect(() => {
        if(localStorage.getItem(STORAGE_KEY)) return;
        const mql = window.matchMedia("(prefers-color-scheme : light)");
        const handler = (e) => setTheme(e.matches ? "light" : "dark")
        mql.addEventListener("change" , handler);
        return () => mql.removeEventListener("change",handler)
    }, []);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }

return(
    <ThemeContext.Provider value={{theme , toggleTheme}}>
        {children}
    </ThemeContext.Provider>
);
}

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if(!ctx) throw new Error("useTheme must be used within a Theme")
    return ctx;   
}