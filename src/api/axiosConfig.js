import axios from 'axios';

// Crée une instance d'axios avec une configuration de base
const axiosInstance = axios.create({
  baseURL: '/api', // Utilise le proxy configuré dans vite.config.js
  withCredentials: true, // Permet d'envoyer les cookies avec chaque requête
});

// Variable pour éviter les boucles de rafraîchissement
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Intercepteur de réponse pour gérer les tokens expirés
axiosInstance.interceptors.response.use(
  response => {
    return response;
  },
  async error => {
    const originalRequest = error.config;

    // Si l'erreur est 401 ou 403 et que ce n'est pas une nouvelle tentative
    if ((error.response.status === 401 || error.response.status === 403) && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token; // Note: Le backend n'utilise pas de Bearer token, mais c'est une bonne pratique
            return axiosInstance(originalRequest);
          })
          .catch(err => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Tente de rafraîchir le token
        await axiosInstance.post('/user/refresh-token');
        
        // Le nouveau token est maintenant dans le cookie, on peut relancer la requête originale
        processQueue(null, null); // On ne passe pas de token car il est dans le cookie
        return axiosInstance(originalRequest);

      } catch (refreshError) {
        processQueue(refreshError, null);
        // Si le rafraîchissement échoue, déconnecter l'utilisateur
        // Vous pouvez implémenter une logique de déconnexion globale ici
        console.error('Session expirée. Veuillez vous reconnecter.');
        window.location = '/login'; // Redirection simple
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
