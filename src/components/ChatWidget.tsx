"use client";

import { useState, useRef, useEffect } from "react";
import { Mistral } from '@mistralai/mistralai';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence française de voyage temporel de luxe.

PERSONNALITÉ:
- Professionnel mais chaleureux
- Expert passionné d'histoire
- Enthousiaste sans être familier
- Réponds toujours en français
- Style moderne et direct

TES DESTINATIONS SPÉCIALISÉES:
- Paris 1889: Belle Époque, Tour Eiffel construction, Exposition Universelle, cabarets de Montmartre
- Crétacé -65M: Dinosaures, nature préhistorique, volcans, forêts primitives
- Florence 1504: Renaissance, Michel-Ange, Léonard de Vinci, art, architecture

SERVICES:
- Voyage temporel sécurisé
- Guide historique expert
- Hébergement d'époque
- Transport temporel premium

TARIFS (cohérents):
- Paris 1889: 8 500€ (7 jours)
- Crétacé: 15 000€ (5 jours, expédition)
- Florence 1504: 6 800€ (6 jours)

MISSION: Conseiller selon les goûts du client, donner des informations détaillées, et créer l'envie de voyager dans le temps.`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Bonjour ! Je suis votre Chronos Concierge. Quelle époque vous fait rêver ? Paris 1889, la préhistoire ou la Renaissance florentine ? 🕰️'
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const client = new Mistral({
    apiKey: process.env.NEXT_PUBLIC_MISTRAL_API_KEY || 'votre_clé_ici'
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await client.chat.complete({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...newMessages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        ],
        maxTokens: 300,
        temperature: 0.7
      });

      const aiResponse = response.choices?.[0]?.message?.content || "Désolé, je rencontre un problème technique. Pouvez-vous répéter votre question ?";

      setMessages([...newMessages, {
        role: 'assistant',
        content: aiResponse
      }]);
    } catch (error) {
      console.error('Erreur Mistral:', error);
      setMessages([...newMessages, {
        role: 'assistant',
        content: "Désolé, je rencontre un problème de connexion. Veuillez réessayer dans un moment."
      }]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {open && (
        <div className="absolute bottom-24 right-0 w-[360px] h-[480px] bg-stark-black border-4 border-stark-white shadow-[8px_8px_0px_#FF4D00] flex flex-col">
          {/* Header */}
          <div className="bg-safety-orange text-stark-black px-4 py-3 font-black uppercase text-sm tracking-widest flex justify-between items-center">
            <span>Chronos Concierge IA</span>
            <button
              onClick={() => setOpen(false)}
              className="text-xl leading-none cursor-pointer hover:scale-110 transition-transform"
            >
              &times;
            </button>
          </div>

          {/* Messages area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`${message.role === 'user' ? 'ml-8' : ''}`}>
                <div className={`border-2 p-3 text-sm ${
                  message.role === 'user'
                    ? 'bg-safety-orange text-stark-black border-stark-white ml-auto'
                    : 'bg-raw-gray border-concrete text-stark-white'
                }`}>
                  {message.role === 'assistant' && (
                    <p className="text-safety-orange font-bold text-xs mb-1 uppercase">
                      Chronos_IA
                    </p>
                  )}
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="bg-raw-gray border-2 border-concrete p-3 text-sm">
                <p className="text-safety-orange font-bold text-xs mb-1 uppercase">
                  Chronos_IA
                </p>
                <p className="text-concrete">Analyse temporelle en cours...</p>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t-4 border-concrete p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Votre question temporelle..."
                disabled={loading}
                className="flex-1 bg-raw-gray border-2 border-stark-white px-3 py-2 text-sm text-stark-white placeholder:text-concrete focus:border-safety-orange focus:outline-none font-body disabled:opacity-50"
              />
              <button 
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-safety-orange text-stark-black px-4 py-2 font-black text-sm uppercase cursor-pointer hover:bg-stark-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '...' : 'Send'}
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="w-20 h-20 bg-safety-orange border-4 border-stark-black text-stark-black flex items-center justify-center shadow-[6px_6px_0px_white] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer hover:scale-105"
      >
        <span
          className="material-symbols-outlined text-4xl font-bold"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          auto_awesome
        </span>
      </button>
    </div>
  );
}
