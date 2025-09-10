import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axiosConfig';
import { AuthContext } from '../../context/AuthContext';
import {
  UserCircleIcon,
  PencilSquareIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  HeartIcon,
  EyeIcon,
  PaperAirplaneIcon,
  MapPinIcon,
  BuildingOffice2Icon,
  PlusCircleIcon,
  BellAlertIcon
} from '@heroicons/react/24/solid';

export default function Profile() {
  const { user: authUser, loading: authLoading } = useContext(AuthContext);
  const [profileUser, setProfileUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [myOffers, setMyOffers] = useState([]);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    // Le AuthContext charge déjà l'utilisateur, nous pouvons l'utiliser directement
    if (authUser) {
      setProfileUser(authUser);
      setEditForm(authUser);
      fetchUserStats();
      fetchMyOffers();
    }
  }, [authUser]);

  const fetchUserStats = async () => {
    try {
      const response = await axiosInstance.get('/user/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques:', error);
    }
  };

  const fetchMyOffers = async () => {
    if (authUser && authUser.role === 'recruteur') {
      try {
        const response = await axiosInstance.get('/offer/my-offers');
        setMyOffers(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des offres:', error);
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.put('/user/profile', editForm);
      setProfileUser(response.data.user);
      setIsEditing(false);
      alert('Profil mis à jour avec succès!');
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      alert('Erreur lors de la mise à jour du profil');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-red-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600 dark:text-gray-400 mt-4">Chargement du profil...</p>
        </div>
      </div>
    );
  }
  
  if (!profileUser) {
    // Gérer le cas où l'utilisateur n'est pas trouvé ou une erreur s'est produite
    return <div className="text-center text-red-500 py-12">Utilisateur non trouvé ou non connecté.</div>;
  }

  // Card Component for modularity
  const Card = ({ children, title }) => (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-6 py-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-700/50 px-6 py-5">{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* -- Profile Header -- */}
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-red-500 to-orange-500"></div>
          <div className="px-6 pb-6 sm:px-8">
            <div className="-mt-16 flex items-end space-x-5">
              <div className="bg-white dark:bg-gray-800 p-1 rounded-full shadow-lg">
                 <UserCircleIcon className="h-32 w-32 text-gray-400 dark:text-gray-500" />
              </div>
              <div className="pt-16 flex-1">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{profileUser.prenom} {profileUser.nom}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {profileUser.titre || (profileUser.role === 'recruteur' ? 'Recruteur' : 'Candidat')} 
                  {profileUser.entreprise && ` chez ${profileUser.entreprise}`}
                </p>
                 <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <MapPinIcon className="h-4 w-4 mr-1.5"/>
                    {profileUser.localisation || 'Localisation non renseignée'}
                 </div>
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <PencilSquareIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500 dark:text-gray-400" />
                {isEditing ? 'Annuler' : 'Modifier le profil'}
              </button>
            </div>
          </div>
        </div>

        {/* Formulaire d'édition */}
        {isEditing && (
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
            <div className="px-6 py-5">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Modifier le profil</h3>
            </div>
            <form onSubmit={handleEditSubmit} className="border-t border-gray-200 dark:border-gray-700/50 px-6 py-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Titre professionnel</label>
                  <input
                    type="text"
                    name="titre"
                    value={editForm.titre || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="Ex: Développeur Full-Stack Senior"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Entreprise</label>
                  <input
                    type="text"
                    name="entreprise"
                    value={editForm.entreprise || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Localisation</label>
                  <input
                    type="text"
                    name="localisation"
                    value={editForm.localisation || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="Ville, Pays"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={editForm.telephone || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    placeholder="+224 xxx xxx xxx"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">À propos</label>
                <textarea
                  name="about"
                  value={editForm.about || ''}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  placeholder="Décrivez votre parcours, vos compétences et vos objectifs professionnels..."
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-500 text-white rounded-md text-sm font-medium hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Sauvegarder
                </button>
              </div>
            </form>
          </div>
        )}

        {/* -- Main Content Grid -- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* -- Left Column -- */}
          <div className="md:col-span-2 space-y-8">
            {/* Section Recruteur */}
            {profileUser.role === 'recruteur' && (
              <Card title="Espace Recruteur">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/poster-offre" className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
                    <PlusCircleIcon className="-ml-1 mr-3 h-5 w-5" />
                    Poster une Offre
                  </Link>
                  <Link to="/notifications" className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-base font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
                    <BellAlertIcon className="-ml-1 mr-3 h-5 w-5" />
                    Notifications
                  </Link>
                </div>
              </Card>
            )}

            <Card title="À propos">
              <p className="text-gray-700 dark:text-gray-300">
                {profileUser.about || "(Placeholder) L'utilisateur n'a pas encore rédigé de description."}
              </p>
            </Card>

            <Card title="Préférences & Compétences">
              <div className="flex flex-wrap gap-2">
                {profileUser.preference && profileUser.preference.length > 0 ? (
                  profileUser.preference.map((pref, index) => (
                    <span key={index} className="inline-block bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200 text-xs font-medium px-2.5 py-1 rounded-full">
                      {pref}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500 dark:text-gray-400">Aucune préférence ajoutée.</p>
                )}
              </div>
            </Card>
          </div>

          {/* -- Right Column (Sidebar) -- */}
          <div className="space-y-8">
            <Card title="Tableau de bord">
                <div className="space-y-4">
                    {profileUser.role === 'recruteur' ? (
                      <>
                        <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-600 dark:text-gray-300">Offres publiées</p>
                            <p className="font-semibold text-red-500 dark:text-red-400">{stats?.offresPubliees || 0}</p>
                        </div>
                        <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-600 dark:text-gray-300">Candidatures reçues</p>
                            <p className="font-semibold text-green-500 dark:text-green-400">{stats?.candidaturesRecues || 0}</p>
                        </div>
                        {myOffers.length > 0 && (
                          <div className="mt-4">
                            <h4 className="text-md font-semibold text-gray-700 dark:text-gray-300 mb-2">Mes offres récentes</h4>
                            <ul className="list-disc list-inside max-h-40 overflow-y-auto text-sm text-gray-600 dark:text-gray-400">
                              {myOffers.slice(0, 5).map((offer) => (
                                <li key={offer._id} className="truncate" title={offer.titre}>
                                  {offer.titre}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-600 dark:text-gray-300">Candidatures envoyées</p>
                            <p className="font-semibold text-blue-500 dark:text-blue-400">{stats?.candidaturesEnvoyees || 0}</p>
                        </div>
                        <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-600 dark:text-gray-300">Profil complété</p>
                            <p className="font-semibold text-green-500 dark:text-green-400">
                              {Math.round(((profileUser.titre ? 1 : 0) + (profileUser.about ? 1 : 0) + (profileUser.localisation ? 1 : 0) + (profileUser.telephone ? 1 : 0)) / 4 * 100)}%
                            </p>
                        </div>
                      </>
                    )}
                </div>
            </Card>

             <Card title="Contact">
                <div className="space-y-3">
                    <div>
                        <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">Email</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{profileUser.email}</p>
                    </div>
                    {profileUser.telephone && (
                      <div>
                          <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">Téléphone</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{profileUser.telephone}</p>
                      </div>
                    )}
                    {profileUser.linkedin && (
                      <div>
                          <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">LinkedIn</p>
                          <a href={profileUser.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400">
                            Voir le profil
                          </a>
                      </div>
                    )}
                    {profileUser.github && (
                      <div>
                          <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">GitHub</p>
                          <a href={profileUser.github} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400">
                            Voir le profil
                          </a>
                      </div>
                    )}
                </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
