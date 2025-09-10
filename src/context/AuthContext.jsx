import React, { createContext, useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axiosConfig';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        // L'intercepteur axios gère déjà le refresh token.
        // On tente simplement de récupérer le profil.
        const response = await axiosInstance.get('/user/profile');
        setUser(response.data);
      } catch (error) {
        // Si une erreur survient (401, 403), cela signifie que l'utilisateur n'est pas authentifié.
        setUser(null);
      }
      setLoading(false);
    };

    checkUser();
  }, []);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, setUser, loading, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour utiliser le contexte d'authentification
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
