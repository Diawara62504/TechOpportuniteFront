import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Opportunités Tech
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Découvrez {totalOffers} opportunités dans le secteur technologique
          </p>
        </div>

        {/* Filtres */}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Recherche */}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recherche
              </label>
              <input
                type="text"
                placeholder="Titre, technologie, localisation..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Type d'offre */}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type d'offre
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Tous les types</option>
                {offerTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>


            {/* Technologies */}


            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Technologies
              </label>
              <select
                value={filters.technologies}
                onChange={(e) => handleFilterChange('technologies', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Toutes les technologies</option>
                {technologies.map(tech => (
                  <option key={tech} value={tech}>{tech}</option>
                ))}
              </select>
            </div>

            {/* Localisation */}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Localisation
              </label>
              <select
                value={filters.localisation}
                onChange={(e) => handleFilterChange('localisation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                <option value="">Toutes les localisations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>


          {/* Bouton clear filters */}


          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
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
                <div key={offer._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                        {offer.titre}
                      </h3>
                      {offer.type && (
                        <span className="bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200 text-xs font-medium px-2.5 py-0.5 rounded-full ml-2">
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
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                          </svg>
                          {offer.technologies}
                        </div>
                      )}
                      

                      {offer.localisation && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {offer.localisation}
                        </div>
                      )}


                      {offer.date && (
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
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
                        className="bg-red-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-600 transition-colors"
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
                  className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Précédent
                </button>
                
                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 text-sm font-medium rounded-md ${
                        currentPage === page
                          ? 'bg-red-500 text-white'
                          : 'text-gray-500 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {page}

                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Suivant
                </button>
              </div>
            )}


            {/* Message si aucune offre */}


            {offers.length === 0 && !loading && (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">Aucune offre trouvée</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Essayez de modifier vos critères de recherche.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

