import {useContext, createContext, useState} from "react";

type ThemeContextType = {
    theme: string,
    toggleTheme: () => void,
    
}

const ThemeContext = createContext<ThemeContextType>();