import React, { useEffect, useContext } from 'react';
import axiosInstance from '../../api/axiosConfig';
import { AuthContext } from '../../context/AuthContext';

export default function Logout() {
  const { setUser } = useContext(AuthContext);

  useEffect(() => {
    const performLogout = async () => {
      try {
        await axiosInstance.get('/user/logout');
      } catch (error) {
        console.error("Erreur lors de la déconnexion:", error);
      } finally {
        // Vider l'état de l'utilisateur dans le contexte
        setUser(null);
        // Forcer une redirection complète pour nettoyer tout état résiduel
        window.location = '/login';
      }
    };

    performLogout();
  }, [setUser]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-300">Déconnexion en cours...</p>
      </div>
    </div>
  );
}
