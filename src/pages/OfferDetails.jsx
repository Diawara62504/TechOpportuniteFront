import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { useToast } from '../context/ToastContext';
import Chat from '../components/Chat';

export default function OfferDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { notifications, setNotifications } = useNotifications();
  const { toast } = useToast();
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    fetchOfferDetails();
  }, [id]);

  const fetchOfferDetails = async () => {
    try {
      const response = await axiosInstance.get(`/offer/details/${id}`);
      const offerData = response.data;
      setOffer(offerData);

      // Vérifier si l'utilisateur a déjà postulé
      if (isAuthenticated && user) {
        const userApplication = offerData.candidatures?.find(
          candidature => candidature.candidat._id === user.id
        );
        setHasApplied(!!userApplication);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'offre:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      await axiosInstance.post(`/offer/apply/${id}`);
      setHasApplied(true);
      // Recharger les détails pour mettre à jour le nombre de candidatures
      fetchOfferDetails();
      
      // Afficher un toast de succès au lieu d'une alerte
      toast.success('Candidature envoyée avec succès ! Le recruteur a été notifié.');
      
      // Incrémenter le compteur de notifications du recruteur (côté client pour feedback immédiat)
      // Le vrai compteur sera mis à jour côté serveur
      if (offer.source && user && offer.source._id === user.id) {
        setNotifications(notifications + 1);
      }
    } catch (error) {
      console.error('Erreur lors de la candidature:', error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Erreur lors de l\'envoi de la candidature. Veuillez réessayer.');
      }
    } finally {
      setApplying(false);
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

  if (!offer) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Offre non trouvée
          </h2>
          <button
            onClick={() => navigate('/categorie')}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Retour aux offres
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Bouton retour */}
        <button
          onClick={() => navigate('/categorie')}
          className="flex items-center text-red-500 hover:text-red-600 mb-6 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour aux offres
        </button>

        {/* Détails de l'offre */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 px-8 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {offer.titre}
                </h1>
                {offer.type && (
                  <span className="bg-white/20 text-white text-sm font-medium px-3 py-1 rounded-full">
                    {offer.type}
                  </span>
                )}
              </div>
              <div className="text-right text-white/90">
                <p className="text-sm">Publié par</p>
                <p className="font-semibold">
                  {offer.source?.nom} {offer.source?.prenom}
                </p>
              </div>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="p-8">
            {/* Informations clés */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {offer.technologies && (
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Technologies</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{offer.technologies}</p>
                  </div>
                </div>
              )}

              {offer.localisation && (
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Localisation</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{offer.localisation}</p>
                  </div>
                </div>
              )}

              {offer.date && (
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Date de publication</p>
                    <p className="font-semibold text-gray-900 dark:text-gray-100">{formatDate(offer.date)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            {offer.description && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Description du poste
                </h2>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {offer.description}
                  </p>
                </div>
              </div>
            )}

            {/* Statistiques des candidatures */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                    Candidatures
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {offer.candidatures?.length || 0} personne{(offer.candidatures?.length || 0) > 1 ? 's ont' : ' a'} postulé pour cette offre
                  </p>
                </div>
                <div className="text-right">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                      {offer.candidatures?.length || 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bouton de candidature */}
            <div className="text-center">
              {!isAuthenticated ? (
                <div className="space-y-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Vous devez être connecté pour postuler à cette offre
                  </p>
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-red-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    Se connecter pour postuler
                  </button>
                </div>
              ) : user && user.role === 'recruteur' ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="font-semibold">Espace Recruteur</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    En tant que recruteur, vous pouvez consulter les candidatures reçues pour cette offre.
                  </p>
                  <button
                    onClick={() => navigate('/recruteur/dashboard')}
                    className="bg-purple-500 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-purple-600 transition-colors"
                  >
                    Voir les candidatures
                  </button>
                </div>
              ) : offer.source && user && offer.source._id === user.id ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold">Votre offre</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Vous ne pouvez pas postuler à votre propre offre. Vous pouvez consulter les candidatures reçues.
                  </p>
                </div>
              ) : hasApplied ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center text-green-600 dark:text-green-400">
                    <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-semibold">Candidature envoyée</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Votre candidature a été envoyée avec succès. Le recruteur a été notifié.
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="bg-red-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {applying ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Envoi en cours...
                    </span>
                  ) : (
                    'Postuler maintenant'
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Contact du recruteur */}
        {offer.source && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Recruteur
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">
                    {offer.source.nom} {offer.source.prenom}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {offer.source.titre || 'Recruteur'}
                    {offer.source.entreprise && ` • ${offer.source.entreprise}`}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {offer.source.email}
                  </p>
                </div>
              </div>
              {offer.source.linkedin && (
                <a
                  href={offer.source.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-600 dark:text-blue-400 text-sm font-medium"
                >
                  Voir LinkedIn
                </a>
              )}
            </div>
            {/* Chat component for recruiter to candidate communication */}
            {user && user.role === 'recruteur' && offer.source._id === user.id && (
              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-2">Messagerie</h4>
                {/* For simplicity, show chat with first candidate if any */}
                {offer.candidatures && offer.candidatures.length > 0 ? (
                  <Chat offerId={offer._id} otherUserId={offer.candidatures[0].candidat._id} />
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">Aucune candidature pour discuter.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
