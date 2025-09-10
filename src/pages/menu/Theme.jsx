import React, { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';

export default function Theme() {
  const { theme, setTheme } = useContext(ThemeContext);

  const themes = [
    {
      name: 'light',
      label: 'Clair',
      icon: <SunIcon className="h-6 w-6" />,
    },
    {
      name: 'dark',
      label: 'Sombre',
      icon: <MoonIcon className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-center mb-6">Choisissez votre thème</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setTheme(t.name)}
                  className={`flex flex-col items-center justify-center p-6 rounded-lg border-2 transition-colors duration-200 ${
                    theme === t.name
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="mb-2">{t.icon}</div>
                  <span className="font-medium">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">Le thème choisi sera sauvegardé pour votre prochaine visite.</p>
        </div>
      </div>
    </div>
  );
}