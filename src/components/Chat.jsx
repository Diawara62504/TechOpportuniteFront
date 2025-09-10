import React, { useState, useEffect, useRef } from 'react';
import axiosInstance from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';

export default function Chat({ offerId, otherUserId }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchConversation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offerId, otherUserId]);

  const fetchConversation = async () => {
    try {
      const response = await axiosInstance.get('/message/conversation', {
        params: {
          userId: otherUserId,
          offreId: offerId
        }
      });
      setMessages(response.data);
      scrollToBottom();
    } catch (error) {
      console.error('Erreur lors de la récupération des messages:', error);
    }
  };

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    try {
      await axiosInstance.post('/message/send', {
        destinataire: otherUserId,
        contenu: newMessage,
        offre: offerId
      });
      setNewMessage('');
      fetchConversation();
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full border border-gray-300 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800">
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`mb-2 max-w-xs p-2 rounded ${
              msg.expediteur === user.id ? 'bg-red-500 text-white self-end' : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 self-start'
            }`}
          >
            {msg.contenu}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <textarea
        className="resize-none border border-gray-300 dark:border-gray-700 rounded p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        rows={3}
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Écrire un message..."
      />
      <button
        onClick={handleSendMessage}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors"
      >
        Envoyer
      </button>
    </div>
  );
}
