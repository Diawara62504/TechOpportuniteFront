import React, { useState } from "react";
import axiosInstance from "../../api/axiosConfig";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

export default function Inscription() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    preference: [],
    role: 'candidat',
    titre: "",
    entreprise: "",
    localisation: "",
    telephone: "",
    linkedin: "",
    github: "",
    portfolio: "",
    about: "",
    experience: [],
    formation: [],
    competences: [],
    langues: []
  });
  const [cvFile, setCvFile] = useState(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const preferences = ["Frontend", "Backend", "Fullstack", "Data", "AI"];

  const handleChange = (e) => { 
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      let newPrefs = [...formData.preference];
      if (checked) newPrefs.push(value);
      else newPrefs = newPrefs.filter((p) => p !== value);
      setFormData({ ...formData, preference: newPrefs });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Créer FormData pour gérer l'upload de fichier
      const formDataToSend = new FormData();

      // Ajouter tous les champs du formulaire
      Object.keys(formData).forEach(key => {
        if (Array.isArray(formData[key])) {
          formDataToSend.append(key, JSON.stringify(formData[key]));
        } else {
          formDataToSend.append(key, formData[key]);
        }
      });

      // Ajouter le fichier CV s'il existe
      if (cvFile) {
        formDataToSend.append('cv', cvFile);
      }

      const response = await axiosInstance.post("/user/register", formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setMessage("Inscription réussie");
      // Reset form
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        password: "",
        preference: [],
        role: 'candidat',
        titre: "",
        entreprise: "",
        localisation: "",
        telephone: "",
        linkedin: "",
        github: "",
        portfolio: "",
        about: "",
        experience: [],
        formation: [],
        competences: [],
        langues: []
      });
      setCvFile(null);
      setShowAdvanced(false);
    } catch (err) {
      setMessage(err.response?.data?.message || "Erreur lors de l'inscription");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Rejoignez TechOpportunités
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Créez votre compte et accédez aux meilleures opportunités tech
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 py-8 px-6 shadow-xl rounded-xl border border-gray-200 dark:border-gray-700">
            {message && (
              <div className={`mb-6 p-4 rounded-lg ${
                message.includes("Erreur") 
                  ? "bg-red-100 text-red-700 border border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800" 
                  : "bg-green-100 text-green-700 border border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
              }`}>
                <div className="flex items-center justify-center">
                  {message.includes("Erreur") ? (
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  <span>{message}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Choix du rôle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Vous êtes ?</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${formData.role === 'candidat' ? 'bg-red-50 border-red-500 text-red-600' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                    <input type="radio" name="role" value="candidat" checked={formData.role === 'candidat'} onChange={handleChange} className="sr-only" />
                    <span>Candidat</span>
                  </label>
                  <label className={`flex items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${formData.role === 'recruteur' ? 'bg-red-50 border-red-500 text-red-600' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                    <input type="radio" name="role" value="recruteur" checked={formData.role === 'recruteur'} onChange={handleChange} className="sr-only" />
                    <span>Recruteur</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Prénom</label>
                  <input id="prenom" type="text" name="prenom" value={formData.prenom} onChange={handleChange} required className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="Votre prénom" />
                </div>
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nom</label>
                  <input id="nom" type="text" name="nom" value={formData.nom} onChange={handleChange} required className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="Votre nom" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Adresse email</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="votre@email.com" />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mot de passe</label>
                <div className="relative">
                  <input id="password" type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} required className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
                    {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Champs supplémentaires selon le rôle */}
              {formData.role === 'recruteur' ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Entreprise</label>
                      <input
                        type="text"
                        name="entreprise"
                        value={formData.entreprise || ''}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Titre/Poste</label>
                      <input
                        type="text"
                        name="titre"
                        value={formData.titre || ''}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Ex: Responsable RH, CEO..."
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Localisation</label>
                    <input
                      type="text"
                      name="localisation"
                      value={formData.localisation || ''}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      placeholder="Ville, Pays"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Titre professionnel</label>
                      <input
                        type="text"
                        name="titre"
                        value={formData.titre || ''}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Ex: Développeur Full-Stack"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Localisation</label>
                      <input
                        type="text"
                        name="localisation"
                        value={formData.localisation || ''}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        placeholder="Ville, Pays"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Préférences technologiques</label>
                    <div className="grid grid-cols-2 gap-3">
                      {preferences.map((pref) => (
                        <label key={pref} className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors">
                          <input type="checkbox" value={pref} checked={formData.preference.includes(pref)} onChange={handleChange} className="h-4 w-4 text-red-500 focus:ring-red-500 border-gray-300 dark:border-gray-600 rounded mr-3" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{pref}</span>
                        </label>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Sélectionnez vos domaines d'intérêt pour des recommandations personnalisées.</p>
                  </div>

                  {/* CV Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CV (optionnel)</label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setCvFile(e.target.files[0])}
                      className="block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100 dark:file:bg-red-900/20 dark:file:text-red-400"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Formats acceptés: PDF, DOC, DOCX (max 5MB)</p>
                  </div>

                  {/* About section */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">À propos de vous</label>
                    <textarea
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      rows={3}
                      className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      placeholder="Décrivez-vous brièvement..."
                    />
                    <div className="flex items-start mt-2">
                      <svg className="w-4 h-4 text-blue-500 dark:text-blue-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Ces informations seront visibles par les recruteurs lors de vos candidatures.
                      </p>
                    </div>
                  </div>

                  {/* Advanced fields toggle */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="showAdvanced"
                      checked={showAdvanced}
                      onChange={(e) => setShowAdvanced(e.target.checked)}
                      className="h-4 w-4 text-red-500 focus:ring-red-500 border-gray-300 dark:border-gray-600 rounded"
                    />
                    <label htmlFor="showAdvanced" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      Remplir les informations détaillées (optionnel)
                    </label>
                  </div>

                  {/* Advanced fields */}
                  {showAdvanced && (
                    <div className="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Téléphone</label>
                          <input
                            type="tel"
                            name="telephone"
                            value={formData.telephone}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            placeholder="+33 6 XX XX XX XX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">LinkedIn</label>
                          <input
                            type="url"
                            name="linkedin"
                            value={formData.linkedin}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            placeholder="https://linkedin.com/in/votreprofil"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">GitHub</label>
                          <input
                            type="url"
                            name="github"
                            value={formData.github}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            placeholder="https://github.com/votreusername"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Portfolio</label>
                          <input
                            type="url"
                            name="portfolio"
                            value={formData.portfolio}
                            onChange={handleChange}
                            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                            placeholder="https://votreportfolio.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Compétences</label>
                        <input
                          type="text"
                          name="competences"
                          value={formData.competences.join(', ')}
                          onChange={(e) => setFormData({...formData, competences: e.target.value.split(',').map(s => s.trim()).filter(s => s)})}
                          className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                          placeholder="JavaScript, React, Node.js, Python..."
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Séparez les compétences par des virgules</p>
                      </div>
                    </div>
                  )}
                </>
              )}

              <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                {isLoading ? "Création du compte..." : "Créer mon compte"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Déjà un compte ?{" "}
                <Link to="/login" className="font-medium text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300">
                  Connectez-vous ici
                </Link>
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              En créant un compte, vous acceptez nos{" "}
              <a href="#" className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300">conditions d'utilisation</a>{" "}
              et notre{" "}
              <a href="#" className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300">politique de confidentialité</a>.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}