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
  HomeIcon,
  Squares2X2Icon,
  ChartBarIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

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
            <div className="relative mr-3">
              {/* Logo container with gradient background */}
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                {/* Tech symbol - combining brackets and circuit pattern */}
                <div className="relative">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none">
                    {/* Circuit-like pattern */}
                    <path d="M4 8h4v2H6v4h2v2H4v-2h2v-4H4V8z" fill="currentColor" opacity="0.8"/>
                    <path d="M20 8h-4v2h2v4h-2v2h4v-2h-2v-4h2V8z" fill="currentColor" opacity="0.8"/>
                    {/* Central tech element */}
                    <circle cx="12" cy="12" r="2" fill="currentColor"/>
                    <path d="M12 6v2M12 16v2M6 12h2M16 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-sm"></div>
                </div>
              </div>
              {/* Small accent dot */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            
            {/* Brand name with modern typography */}
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-red-600 to-gray-900 dark:from-gray-100 dark:via-red-400 dark:to-gray-100 bg-clip-text text-transparent leading-tight">
                Tech<span className="text-red-500 dark:text-red-400">Opportunités</span>
              </h1>
              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium tracking-wider uppercase">
                Votre avenir tech
              </div>
            </div>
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
            {user ? (
              <>
                {/* Notifications */}
                <Link 
                  to="/notifications" 
                  className="relative p-2 text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <BellIcon className="w-6 h-6" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </Link>

                {/* Profile Menu */}
                <div className="relative">
                  <button
                    onClick={toggleProfileMenu}
                    className="flex items-center space-x-2 text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <UserCircleIcon className="w-6 h-6" />
                    <span className="text-sm font-medium">{user.prenom}</span>
                    <ChevronDownIcon className="w-4 h-4" />
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50">
                      <Link 
                        to="/menu/profile" 
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={closeMenus}
                      >
                        <UserCircleIcon className="w-4 h-4 mr-3" />
                        Profil
                      </Link>
                      <Link 
                        to="/menu/langue" 
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={closeMenus}
                      >
                        <GlobeAltIcon className="w-4 h-4 mr-3" />
                        Langue
                      </Link>
                      <Link 
                        to="/menu/theme" 
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={closeMenus}
                      >
                        <SunIcon className="w-4 h-4 mr-3" />
                        Thème
                      </Link>
                      <hr className="my-1 border-gray-200 dark:border-gray-600" />
                      <Link 
                        to="/menu/logout" 
                        className="flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                        onClick={closeMenus}
                      >
                        <ArrowRightOnRectangleIcon className="w-4 h-4 mr-3" />
                        Déconnexion
                      </Link>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-500 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white px-3 py-2 text-sm font-medium transition-colors">
                  Se connecter
                </Link>
                <Link to="/register" className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
                  S'inscrire
                </Link>
              </>
            )}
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
              
              {user && (
                <Link 
                  to="/notifications" 
                  className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  onClick={closeMenus}
                >
                  <BellIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                  <span className="flex-1">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </Link>
              )}
              
              <Link 
                to="/menu/profile" 
                className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                onClick={closeMenus}
              >
                <UserCircleIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Profil
              </Link>
              <Link 
                to="/menu/langue" 
                className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                onClick={closeMenus}
              >
                <GlobeAltIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Langue
              </Link>
              <Link 
                to="/menu/theme" 
                className="flex items-center px-3 py-2 text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                onClick={closeMenus}
              >
                <SunIcon className="w-5 h-5 mr-3 text-gray-400 dark:text-gray-500" />
                Thème
              </Link>
              <Link 
                to="/menu/logout" 
                className="flex items-center px-3 py-2 text-red-600 dark:text-red-500 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                onClick={closeMenus}
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5 mr-3" />
                Déconnexion
              </Link>
            </div>

            {/* Actions mobile */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
              {!user ? (
                <>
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
                </>
              ) : null}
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
