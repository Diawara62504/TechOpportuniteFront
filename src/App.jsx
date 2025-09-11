import React from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';
import Accueil from "./pages/Accueil";
import Categorie from "./pages/Categorie";
import OfferDetails from "./pages/OfferDetails";
import Statistique from "./pages/statistique";
import Profile from "./pages/menu/Profile";
import Langue from "./pages/menu/Langue";
import Theme from "./pages/menu/Theme";
import Logout from "./pages/menu/Logout";
import PostOffer from "./pages/PostOffer"; // Importer le nouveau composant
import Notifications from "./pages/Notifications";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import NotFound from './pages/NotFound';
import Register from "./pages/Form/Register";
import Login from "./pages/Form/Login";
import Header from './components/Header';
import Footer from './components/Footer';

// Le composant AppContent contient la logique pour afficher ou non le Footer
function AppContent() {
  const location = useLocation();
  const noFooterRoutes = ['/menu/profile', '/menu/langue', '/menu/theme', '/poster-offre'];

  const shouldShowFooter = !noFooterRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main className="flex-grow">
        <Routes>
          {/* Routes Publiques */}
          <Route path='/' element={<Accueil />} />
          <Route path='/Categorie' element={<Categorie />} />
          <Route path='/offer/:id' element={<OfferDetails />} />
          <Route path='/Statistique' element={<Statistique />} />
          <Route path='/Register' element={<Register />} />
          <Route path='/Login' element={<Login />} />
          <Route path='*' element={<NotFound />} />

          {/* Routes Protégées */}
          <Route path='/menu/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path='/menu/langue' element={<ProtectedRoute><Langue /></ProtectedRoute>} />
          <Route path='/menu/theme' element={<ProtectedRoute><Theme /></ProtectedRoute>} />
          <Route path='/menu/logout' element={<ProtectedRoute><Logout /></ProtectedRoute>} />
          <Route path='/poster-offre' element={<ProtectedRoute><PostOffer /></ProtectedRoute>} />
          <Route path='/notifications' element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path='/mes-offres' element={<Navigate to="/recruteur/dashboard" replace />} />
          <Route path='/recruteur/dashboard' element={<ProtectedRoute><RecruiterDashboard /></ProtectedRoute>} />
        </Routes>
      </main>
      {shouldShowFooter && <Footer />}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <ToastProvider>
            <BrowserRouter>
              <AppContent />
            </BrowserRouter>
          </ToastProvider>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
