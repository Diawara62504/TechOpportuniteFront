import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Bars3Icon, 
  XMarkIcon, 
  ChevronDownIcon,
  GlobeAltIcon,
  UserCircleIcon,
  SunIcon,
  ArrowRightOnRectangleIcon,
  HomeIcon, // New import
  Squares2X2Icon, // New import
  ChartBarIcon // New import for Statistiques
} from '@heroicons/react/24/outline';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm dark:shadow-gray-700 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">TechOpportunités</h1>
          </div>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`flex flex-col items-center px-2 py-1 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-red-500' 
                  : 'text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <HomeIcon className="w-6 h-6 mb-1" />
              Accueil
            </Link>
            <Link 
              to="/categorie" 
              className={`flex flex-col items-center px-2 py-1 rounded-md text-sm font-medium transition-colors ${
                isActive('/categorie') 
                  ? 'text-red-500' 
                  : 'text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Squares2X2Icon className="w-6 h-6 mb-1" />
              Catégories
            </Link>
            <Link 
              to="/statistique" 
              className={`flex flex-col items-center px-2 py-1 rounded-md text-sm font-medium transition-colors ${
                isActive('/statistique') 
                  ? 'text-red-500' 
                  : 'text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <ChartBarIcon className="w-6 h-6 mb-1" />
              Statistiques
            </Link>
            <Link 
              to="/menu/profile" 
              className={`flex flex-col items-center px-2 py-1 rounded-md text-sm font-medium transition-colors ${
                isActive('/menu/profile') 
                  ? 'text-red-500' 
                  : 'text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <UserCircleIcon className="w-6 h-6 mb-1" />
              Profil
            </Link>
          </nav>

          {/* Actions desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors">
              Se connecter
            </Link>
            <Link to="/register" className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
              S'inscrire
            </Link>
          </div>

          {/* Bouton menu mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="w-6 h-6" />
              ) : (
                <Bars3Icon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4">
            <nav className="space-y-2 mb-4">
              <Link 
                to="/" 
                className={`flex items-center px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
                onClick={closeMenus}
              >
                <HomeIcon className="w-5 h-5 mr-3" />
                Accueil
              </Link>
              <Link 
                to="/categorie" 
                className={`flex items-center px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  isActive('/categorie') 
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
                onClick={closeMenus}
              >
                <Squares2X2Icon className="w-5 h-5 mr-3" />
                Catégories
              </Link>
              <Link 
                to="/statistique" 
                className={`flex items-center px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  isActive('/statistique') 
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
                onClick={closeMenus}
              >
                <ChartBarIcon className="w-5 h-5 mr-3" />
                Statistiques
              </Link>
              <Link 
                to="/menu/profile" 
                className={`flex items-center px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                  isActive('/menu/profile') 
                    ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                    : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
                onClick={closeMenus}
              >
                <UserCircleIcon className="w-5 h-5 mr-3" />
                Profil
              </Link>
            </nav>

            {/* Options utilisateur mobile */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 mb-2">Options utilisateur</div>
              
              <Link 
                to="/menu/profile" 
                className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                onClick={closeMenus}
              >
                <UserCircleIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Profil
              </Link>
              
              <Link to="/menu/langue" className="w-full flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors" onClick={closeMenus}>
                <GlobeAltIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Langue
              </Link>
              
              <Link to="/menu/theme" className="w-full flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors" onClick={closeMenus}>
                <SunIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Thème
              </Link>
              
              <Link to="/menu/logout" className="w-full flex items-center px-3 py-2 text-red-600 dark:text-red-500 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" onClick={closeMenus}>
                <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3" />
                Déconnexion
              </Link>
            </div>

            {/* Actions mobile */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
              <Link 
                to="/login" 
                className="block w-full text-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors mb-2"
                onClick={closeMenus}
              >
                Se connecter
              </Link>
              <Link 
                to="/register" 
                className="block w-full text-center bg-red-500 text-white px-3 py-2 rounded-lg text-base font-medium hover:bg-red-600 transition-colors"
                onClick={closeMenus}
              >
                S'inscrire
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Overlay pour fermer le menu mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={closeMenus}
        />
      )}
    </header>
  );
}
