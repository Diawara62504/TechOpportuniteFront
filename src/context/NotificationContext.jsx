import React, { createContext, useContext, useState, useEffect } from 'react';
import axiosInstance from '../api/axiosConfig';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [unreadCount, setUnreadCount] = useState(0);
  const { user } = useAuth();

  const fetchUnreadCount = async () => {
    if (!user) return;
    
    try {
      const response = await axiosInstance.get('/notification/unread-count');
      setUnreadCount(response.data.count);
    } catch (error) {
      console.error('Erreur lors de la récupération du nombre de notifications non lues:', error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axiosInstance.put(`/notification/${notificationId}/lu`);
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Erreur lors du marquage comme lu:', error);
    }
  };

  const incrementUnreadCount = () => {
    setUnreadCount(prev => prev + 1);
  };

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
      
      // Rafraîchir le compteur toutes les 30 secondes
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  return (
    <NotificationContext.Provider value={{
      unreadCount,
      fetchUnreadCount,
      markAsRead,
      incrementUnreadCount
    }}>
      {children}
    </NotificationContext.Provider>
  );
};