import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import { CodeIcon, LocationIcon, CalendarIcon } from '../components/Icons';
import AnimatedBackground from '../components/AnimatedBackground';

export default function Categorie() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalOffers, setTotalOffers] = useState(0);
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    technologies: '',
    localisation: ''
  });
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Types d'offres disponibles
  const offerTypes = [
    'CDI', 'CDD', 'Freelance', 'Stage', 'Alternance', 'Consultant', 'Remote', 'Hybride'
  ];

  // Technologies populaires
  const technologies = [
    'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'PHP', 'Vue.js', 'Angular',
    'TypeScript', 'MongoDB', 'MySQL', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes',
    'DevOps', 'Machine Learning', 'Data Science', 'Mobile', 'iOS', 'Android'
  ];

  // Localisations populaires
  const locations = [
    'Dakar','Guinée', 'Abidjan', 'Lagos', 'Nairobi', 'Cairo', 'Casablanca', 'Tunis',
    'Remote', 'France', 'Canada', 'USA', 'Europe', 'Afrique'
  ];

  useEffect(() => {
    fetchOffers();
  }, [currentPage, filters]);

  // Rafraîchir les offres automatiquement
  useEffect(() => {
    const handleFocus = () => {
      fetchOffers();
    };
    
    // Rafraîchissement automatique toutes les 30 secondes
    const interval = setInterval(() => {
      fetchOffers();
    }, 30000);
    
    window.addEventListener('focus', handleFocus);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, []);

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 12,
        ...(filters.search && { search: filters.search })
      });

      const response = await axiosInstance.get(`/offer?${params}`);
      const { getoffer, pageTotale, total } = response.data;
      
      // Filtrer côté client pour les filtres spécifiques
      let filteredOffers = getoffer;
      
      if (filters.type) {
        filteredOffers = filteredOffers.filter(offer => 
          offer.type?.toLowerCase().includes(filters.type.toLowerCase())
        );
      }
      
      if (filters.technologies) {
        filteredOffers = filteredOffers.filter(offer => 
          offer.technologies?.toLowerCase().includes(filters.technologies.toLowerCase())
        );
      }
      
      if (filters.localisation) {
        filteredOffers = filteredOffers.filter(offer => 
          offer.localisation?.toLowerCase().includes(filters.localisation.toLowerCase())
        );
      }

      setOffers(filteredOffers);
      setTotalPages(pageTotale);
      setTotalOffers(total);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Erreur lors de la récupération des offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setCurrentPage(1); // Reset à la première page
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      type: '',
      technologies: '',
      localisation: ''
    });
    setCurrentPage(1);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  return (
    <AnimatedBackground variant="tech">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header avec barre de recherche moderne */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-red-600 to-gray-900 dark:from-gray-100 dark:via-red-400 dark:to-gray-100 bg-clip-text text-transparent mb-4">
              Opportunités Tech
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Découvrez {totalOffers} opportunités dans le secteur technologique
            </p>
          </div>

          {/* Barre de recherche principale moderne */}
          <div className="max-w-4xl mx-auto mb-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-2">
                <div className="flex items-center">
                  <div className="flex-shrink-0 p-3">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Rechercher par titre, technologie, entreprise..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="flex-1 px-4 py-4 text-lg bg-transparent border-none focus:outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
                  <button
                    onClick={fetchOffers}
                    className="flex-shrink-0 bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Rechercher
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Dernière mise à jour: {lastUpdate.toLocaleTimeString('fr-FR')}
            </p>
          </div>
        </div>

        {/* Filtres avancés */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Type d'offre */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Type d'offre
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm"
              >
                <option value="">Tous les types</option>
                {offerTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Technologies
              </label>
              <select
                value={filters.technologies}
                onChange={(e) => handleFilterChange('technologies', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm"
              >
                <option value="">Toutes les technologies</option>
                {technologies.map(tech => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>

            {/* Localisation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Localisation
              </label>
              <select
                value={filters.localisation}
                onChange={(e) => handleFilterChange('localisation', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm"
              >
                <option value="">Toutes les localisations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={clearFilters}
              className="px-6 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Effacer les filtres
            </button>
          </div>
        </div>

        {/* Résultats */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
          </div>
        ) : (
          <>
            {/* Grille des offres */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {offers.map((offer) => (
                <div key={offer._id} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                        {offer.titre}
                      </h3>
                      {offer.type && (
                        <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-medium px-3 py-1 rounded-full ml-2 shadow-sm">
                          {offer.type}
                        </span>
                      )}
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
                      {offer.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      {offer.technologies && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <CodeIcon className="w-4 h-4 mr-2" />
                          {offer.technologies}
                        </div>
                      )}
                      
                      {offer.localisation && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <LocationIcon className="w-4 h-4 mr-2" />
                          {offer.localisation}
                        </div>
                      )}

                      {offer.date && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <CalendarIcon className="w-4 h-4 mr-2" />
                          {formatDate(offer.date)}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {offer.source && (
                          <span>Par {offer.source.nom} {offer.source.prenom}</span>
                        )}
                      </div>
                      <Link 
                        to={`/offer/${offer._id}`}
                        className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      >
                        Voir l'offre
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-white dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Précédent
                </button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                        currentPage === page
                          ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                          : 'text-gray-500 dark:text-gray-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 hover:bg-white dark:hover:bg-gray-800'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300/50 dark:border-gray-600/50 rounded-xl hover:bg-white dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Suivant
                </button>
              </div>
            )}

            {/* Message si aucune offre */}
            {offers.length === 0 && !loading && (
              <div className="text-center py-12">
                <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Aucune offre trouvée</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Essayez de modifier vos critères de recherche.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AnimatedBackground>
  );
}
