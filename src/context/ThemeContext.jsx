import React, { createContext, useState, useEffect } from 'react';

// Créer le contexte
export const ThemeContext = createContext();

// Créer le fournisseur de contexte
export const ThemeProvider = ({ children }) => {
  // L'état du thème, initialisé depuis le localStorage ou par défaut sur 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light'; // 'light' est le thème par défaut
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    // Supprimer l'ancienne classe et ajouter la nouvelle
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);

    // Sauvegarder le choix du thème dans le localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
