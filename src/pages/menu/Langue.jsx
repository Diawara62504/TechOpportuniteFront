import React, { useState } from 'react';
import { GlobeAltIcon, CheckIcon } from '@heroicons/react/24/outline';

export default function Langue() {
  const [selectedLanguage, setSelectedLanguage] = useState('fr');

  const languages = [
    {
      code: 'fr',
      name: 'Français',
      flag: '🇫🇷',
      region: 'France'
    },
    {
      code: 'en',
      name: 'English',
      flag: '🇺🇸',
      region: 'United States'
    },
    {
      code: 'ar',
      name: 'العربية',
      flag: '🇸🇦',
      region: 'Saudi Arabia'
    },
    {
      code: 'es',
      name: 'Español',
      flag: '🇪🇸',
      region: 'España'
    }
  ];

  const handleLanguageChange = (languageCode) => {
    setSelectedLanguage(languageCode);
    // Ici vous pouvez ajouter la logique pour changer la langue de l'application
    console.log('Langue sélectionnée:', languageCode);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <GlobeAltIcon className="h-8 w-8 text-red-600 dark:text-red-400" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Choisissez votre langue
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Sélectionnez la langue d'affichage de l'interface
              </p>
            </div>

            <div className="space-y-3">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedLanguage === language.code
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-4">{language.flag}</span>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        {language.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {language.region}
                      </p>
                    </div>
                  </div>
                  {selectedLanguage === language.code && (
                    <CheckIcon className="h-6 w-6 text-red-600 dark:text-red-400" />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                    Fonctionnalité en développement
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    La traduction complète de l'interface sera disponible prochainement. 
                    Actuellement, l'application est disponible en français.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}