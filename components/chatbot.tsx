'use client';

import { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour ! 👋 Je suis votre assistant EasyFunnel. Comment puis-je vous aider aujourd\'hui ?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Réponses prédéfinies du chatbot
  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('prix') || message.includes('tarif') || message.includes('coût')) {
      return 'Nos tarifs sont très compétitifs ! 💰\n\n• **Starter** : Gratuit à vie\n• **Pro** : 29€/mois\n• **Enterprise** : 99€/mois\n\nTous nos plans incluent un essai gratuit de 14 jours !';
    }
    
    if (message.includes('comment') || message.includes('utiliser') || message.includes('fonctionnement')) {
      return 'EasyFunnel est très simple à utiliser ! 🚀\n\n1. **Créez** vos pages avec notre éditeur drag & drop\n2. **Configurez** vos paiements Stripe\n3. **Lancez** vos campagnes marketing\n4. **Analysez** vos résultats en temps réel\n\nVoulez-vous que je vous montre une démo ?';
    }
    
    if (message.includes('aide') || message.includes('support') || message.includes('problème')) {
      return 'Je suis là pour vous aider ! 🆘\n\n📧 **Email** : support@easyfunnel.com\n📞 **Téléphone** : +33 1 23 45 67 89\n💬 **Chat** : Disponible 24h/7j\n\nRéponse garantie sous 2h en jours ouvrés !';
    }
    
    if (message.includes('fonctionnalité') || message.includes('feature')) {
      return 'EasyFunnel propose de nombreuses fonctionnalités ! ✨\n\n• Éditeur drag & drop intuitif\n• Paiements Stripe intégrés\n• Email marketing automation\n• Analytics en temps réel\n• Templates haute conversion\n• Domaines personnalisés\n\nQuelle fonctionnalité vous intéresse le plus ?';
    }
    
    if (message.includes('gratuit') || message.includes('essai') || message.includes('demo')) {
      return 'Oui ! Vous pouvez essayer EasyFunnel gratuitement ! 🎉\n\n• **14 jours d\'essai gratuit**\n• Aucune carte bancaire requise\n• Accès à toutes les fonctionnalités Pro\n• Support inclus\n\nCommencez dès maintenant en cliquant sur "Essai gratuit" !';
    }
    
    if (message.includes('bonjour') || message.includes('salut') || message.includes('hello')) {
      return 'Bonjour ! 😊 Ravi de vous rencontrer ! Je suis votre assistant virtuel EasyFunnel. Je peux vous aider avec :\n\n• Informations sur nos tarifs\n• Guide d\'utilisation\n• Support technique\n• Démonstrations\n\nQue puis-je faire pour vous ?';
    }
    
    if (message.includes('merci') || message.includes('thanks')) {
      return 'De rien ! 😊 C\'est un plaisir de vous aider ! N\'hésitez pas si vous avez d\'autres questions. Bonne journée avec EasyFunnel ! 🚀';
    }
    
    // Réponse par défaut
    return 'Merci pour votre question ! 🤔 Je ne suis pas sûr de comprendre exactement ce que vous cherchez.\n\nVoici ce que je peux vous aider :\n\n• **Tarifs** et plans d\'abonnement\n• **Fonctionnalités** de la plateforme\n• **Support** technique\n• **Démonstrations** et essais gratuits\n\nPourriez-vous reformuler votre question ? Ou contactez notre équipe à support@easyfunnel.com pour une aide personnalisée !';
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simuler un délai de réponse du bot
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputMessage),
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000); // Délai entre 1-3 secondes
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Bouton flottant du chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 relative"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageCircle className="w-6 h-6" />
              {/* Indicateur de notification */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            </>
          )}
        </button>
      </div>

      {/* Fenêtre du chatbot */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col overflow-hidden">
          
          {/* Header du chatbot */}
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">Assistant EasyFunnel</h3>
                <p className="text-sm opacity-90">En ligne • Répond en moins d'1 min</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.isUser ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.isUser 
                    ? 'bg-pink-500 text-white' 
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                }`}>
                  {message.isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-[75%] p-3 rounded-2xl ${
                  message.isUser
                    ? 'bg-pink-500 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-bl-sm border border-gray-200'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <p className={`text-xs mt-1 opacity-70 ${
                    message.isUser ? 'text-pink-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString('fr-FR', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Indicateur de frappe */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-bl-sm border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Zone de saisie */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Tapez votre message..."
                className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white p-3 rounded-full transition-all duration-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Powered by EasyFunnel AI • Disponible 24h/7j
            </p>
          </div>
        </div>
      )}
    </>
  );
}