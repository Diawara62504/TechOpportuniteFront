import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    // Affiche un spinner de chargement pendant la vérification de l'authentification
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-500"></div>
      </div>
    );
  }

  if (!user) {
    // Si le chargement est terminé et qu'il n'y a pas d'utilisateur,
    // redirige vers la page de connexion.
    // On passe l'URL actuelle pour pouvoir y revenir après la connexion.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Si l'utilisateur est authentifié, affiche le composant enfant (la page protégée).
  return children;
};

export default ProtectedRoute;
