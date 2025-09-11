import React, { useState, useEffect, useContext } from 'react';
import axiosInstance from '../api/axiosConfig';
import { ThemeContext } from '../context/ThemeContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { ChartBarIcon, CpuChipIcon, GlobeAltIcon, CalendarDaysIcon, ClipboardDocumentListIcon, ComputerDesktopIcon, ArrowPathIcon, ExclamationTriangleIcon, BriefcaseIcon, TagIcon, CodeBracketIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { ClipboardListIcon, PresentationChartBarIcon, DatabaseIcon, ClockIcon, RefreshIcon } from '../components/Icons';

// Enregistrer les composants Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function Statistique() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get('/stats');
      setStats(response.data);
    } catch (err) {
      setError('Erreur lors du chargement des statistiques');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  // Configuration des couleurs
  const colors = [
    '#EF4444', '#F97316', '#EAB308', '#22C55E', '#06B6D4',
    '#3B82F6', '#8B5CF6', '#EC4899', '#84CC16', '#F59E0B'
  ];

  // Couleurs pour les textes et grilles des graphiques en fonction du thème
  const textColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)';
  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

  // Données pour le graphique en barres (Types d\'offres)
  const typeData = {
    labels: stats?.parType?.map(item => item._id || 'Non spécifié') || [],
    datasets: [
      {
        label: 'Nombre d\'offres',
        data: stats?.parType?.map(item => item.count) || [],
        backgroundColor: colors.slice(0, stats?.parType?.length || 0),
        borderColor: colors.slice(0, stats?.parType?.length || 0),
        borderWidth: 1,
      },
    ],
  };

  // Données pour le graphique en donut (Technologies)
  const techData = {
    labels: stats?.parTech?.map(item => item._id || 'Non spécifié') || [],
    datasets: [
      {
        data: stats?.parTech?.map(item => item.count) || [],
        backgroundColor: colors,
        borderColor: theme === 'dark' ? '#1f2937' : '#ffffff', // Adapter le fond du donut
        borderWidth: 2,
      },
    ],
  };

  // Données pour le graphique en barres (Localisations)
  const locationData = {
    labels: stats?.parLocalisation?.map(item => item._id || 'Non spécifiée') || [],
    datasets: [
      {
        label: 'Nombre d\'offres',
        data: stats?.parLocalisation?.map(item => item.count) || [],
        backgroundColor: colors.slice(0, stats?.parLocalisation?.length || 0),
        borderColor: colors.slice(0, stats?.parLocalisation?.length || 0),
        borderWidth: 1,
      },
    ],
  };

  // Données pour le graphique linéaire (Évolution temporelle)
  const timelineData = {
    labels: stats?.parMois?.map(item => {
      const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
      return `${monthNames[item._id.month - 1]} ${item._id.year}`;
    }) || [],
    datasets: [
      {
        label: 'Offres publiées',
        data: stats?.parMois?.map(item => item.count) || [],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#EF4444',
        pointBorderColor: '#fff',
      },
    ],
  };

  // Options communes pour les graphiques
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
        }
      },
      tooltip: {
        titleColor: '#fff',
        bodyColor: '#fff',
        backgroundColor: '#1f2937',
      }
    },
  };

  const barOptions = {
    ...commonOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: textColor,
        },
        grid: {
          color: gridColor,
        }
      },
      x: {
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        }
      }
    },
  };

  const lineOptions = {
    ...commonOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          color: textColor,
        },
        grid: {
          color: gridColor,
        }
      },
      x: {
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        }
      }
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Chargement des statistiques...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4"><ExclamationTriangleIcon className="h-16 w-16 mx-auto"/></div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Erreur</h2>
          <p className="text-gray-600 dark:text-gray-300">{error}</p>
          <button
            onClick={fetchStats}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="flex items-center text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            <ChartBarIcon className="h-10 w-10 mr-4 text-red-500" /> Statistiques TechOpportunités
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Analyse complète du marché des opportunités tech
          </p>
        </div>

        {/* Cartes de statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total des offres</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats?.total || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Types d'offres</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats?.parType?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Technologies</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats?.parTech?.length || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Localisations</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats?.parLocalisation?.length || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Graphiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Graphique en barres - Types d\'offres */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
             <ChartBarIcon className="h-6 w-6 mr-2 text-red-500" /> Repartition par type d'offre
            </h3>
            <div className="h-80">
              <Bar data={typeData} options={barOptions} />
            </div>
          </div>

          {/* Graphique en donut - Technologies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              <CpuChipIcon className="h-6 w-6 mr-2 text-red-500" /> Top 10 Technologies
            </h3>
            <div className="h-80 flex items-center justify-center">
              <Doughnut data={techData} options={commonOptions} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Graphique en barres - Localisations */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              <GlobeAltIcon className="h-6 w-6 mr-2 text-red-500" /> Top 10 Localisations
            </h3>
            <div className="h-80">
              <Bar data={locationData} options={barOptions} />
            </div>
          </div>

          {/* Graphique linéaire - Évolution temporelle */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              <CalendarDaysIcon className="h-6 w-6 mr-2 text-red-500" /> Évolution des offres
            </h3>
            <div className="h-80">
              <Line data={timelineData} options={lineOptions} />
            </div>
          </div>
        </div>

        {/* Tableaux détaillés */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tableau des types */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              <ClipboardListIcon className="h-5 w-5 mr-2 text-red-500" /> Détail par type
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Pourcentage
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {stats?.parType?.map((item, index) => {
                    const percentage = ((item.count / stats.total) * 100).toFixed(1);
                    return (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                          {item._id || 'Non spécifié'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {item.count}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                              <div 
                                className="bg-red-500 h-2 rounded-full"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            {percentage}%
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tableau des technologies */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="flex items-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              <ComputerDesktopIcon className="h-5 w-5 mr-2 text-red-500" /> Détail par technologie
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Technologie
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Pourcentage
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {stats?.parTech?.map((item, index) => {
                    const percentage = ((item.count / stats.total) * 100).toFixed(1);
                    return (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                          {item._id || 'Non spécifiée'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {item.count}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            {percentage}%
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer avec informations */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-center">
            <h3 className="flex items-center justify-center text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              <PresentationChartBarIcon className="h-5 w-5 mr-2 text-red-500" /> Données en temps réel
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Ces statistiques sont mises à jour automatiquement avec les nouvelles offres publiées.
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center">
                <RefreshIcon className="h-4 w-4 mr-1" /> Dernière mise à jour: {new Date().toLocaleString('fr-FR')}
              </span>
              <span className="flex items-center">
                <DatabaseIcon className="h-4 w-4 mr-1" /> Total: {stats?.total || 0} offres
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
