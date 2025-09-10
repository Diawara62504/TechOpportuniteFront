import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    if (user && user.role !== 'recruteur') {
      navigate('/');
      return;
    }
    fetchMyOffers();
  }, [user, navigate]);

  const fetchMyOffers = async () => {
    try {
      const response = await axiosInstance.get('/offer/my-offers');
      setOffers(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des offres:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOfferDetails = async (offerId) => {
    try {
      const response = await axiosInstance.get(`/offer/details/${offerId}`);
      setSelectedOffer(response.data);
      setApplications(response.data.candidatures || []);
    } catch (error) {
      console.error('Erreur lors de la récupération des détails:', error);
    }
  };

  const validateApplication = async (candidatureId, statut) => {
    try {
      // Mettre à jour le statut de la candidature
      await axiosInstance.put(`/offer/application/${candidatureId}`, { statut });

      // Rafraîchir les données
      if (selectedOffer) {
        fetchOfferDetails(selectedOffer._id);
      }

      // Créer une notification pour le candidat
      const candidature = applications.find(app => app._id === candidatureId);
      if (candidature) {
        await axiosInstance.post('/notification', {
          receveur: candidature.candidat._id || candidature.candidat,
          contenue: `Votre candidature pour "${selectedOffer.titre}" a été ${statut === 'acceptee' ? 'acceptée' : 'refusée'}.`,
          type: 'validation',
          offre: selectedOffer._id
        });
      }

      alert(`Candidature ${statut === 'acceptee' ? 'acceptée' : 'refusée'} avec succès!`);
    } catch (error) {
      console.error('Erreur lors de la validation:', error);
      alert('Erreur lors de la validation de la candidature');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Tableau de bord Recruteur
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez vos offres d'emploi et consultez les candidatures
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Liste des offres */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Mes offres ({offers.length})
              </h2>

              {offers.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    Vous n'avez pas encore publié d'offres
                  </p>
                  <button
                    onClick={() => navigate('/post-offer')}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Publier une offre
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {offers.map((offer) => (
                    <div
                      key={offer._id}
                      onClick={() => fetchOfferDetails(offer._id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedOffer && selectedOffer._id === offer._id
                          ? 'bg-red-50 border-red-500 dark:bg-red-900/20 dark:border-red-500'
                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600'
                      }`}
                    >
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {offer.titre}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {offer.localisation}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(offer.date)}
                        </span>
                        <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full dark:bg-red-900 dark:text-red-300">
                          {offer.candidatures?.length || 0} candidat{(offer.candidatures?.length || 0) > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Détails des candidatures */}
          <div className="lg:col-span-2">
            {selectedOffer ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                      {selectedOffer.titre}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      {applications.length} candidature{applications.length > 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/offer/${selectedOffer._id}`)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                  >
                    Voir l'offre
                  </button>
                </div>

                {applications.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">
                      Aucune candidature pour le moment
                    </p>
                    <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                      Les candidatures apparaîtront ici dès qu'un candidat postule
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((application) => (
                      <div key={application._id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                              {application.profilCandidat?.nom} {application.profilCandidat?.prenom}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-2">
                              {application.profilCandidat?.titre || 'Candidat'}
                            </p>
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              {application.profilCandidat?.email}
                            </div>
                            {application.profilCandidat?.telephone && (
                              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                {application.profilCandidat?.telephone}
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              application.statut === 'acceptee'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                                : application.statut === 'refusee'
                                ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                            }`}>
                              {application.statut === 'acceptee' ? 'Acceptée' :
                               application.statut === 'refusee' ? 'Refusée' : 'En attente'}
                            </span>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {formatDate(application.dateCandidature)}
                            </p>
                          </div>
                        </div>

                        {/* Informations supplémentaires */}
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          {application.profilCandidat?.competences && application.profilCandidat.competences.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Compétences</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {application.profilCandidat.competences.join(', ')}
                              </p>
                            </div>
                          )}

                          {application.profilCandidat?.localisation && (
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">Localisation</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {application.profilCandidat.localisation}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* CV */}
                        {application.profilCandidat?.cvUrl && (
                          <div className="mb-4">
                            <a
                              href={`http://localhost:3001${application.profilCandidat.cvUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              Voir le CV
                            </a>
                          </div>
                        )}

                        {/* Actions */}
                        {application.statut === 'en_attente' && (
                          <div className="flex space-x-3">
                            <button
                              onClick={() => validateApplication(application._id, 'acceptee')}
                              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                            >
                              Accepter
                            </button>
                            <button
                              onClick={() => validateApplication(application._id, 'refusee')}
                              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                            >
                              Refuser
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-12 text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Sélectionnez une offre
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Cliquez sur une offre pour voir les candidatures
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
