import { NextRequest, NextResponse } from 'next/server';
import { Mistral } from '@mistralai/mistralai';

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

const client = new Mistral({
  apiKey: process.env.MISTRAL_API_KEY!
});

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages invalides' },
        { status: 400 }
      );
    }

    const response = await client.chat.complete({
      model: 'mistral-small-latest',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages
      ],
      maxTokens: 300,
      temperature: 0.7
    });

    const aiResponse = response.choices?.[0]?.message?.content || 
      "Désolé, je rencontre un problème technique. Pouvez-vous répéter votre question ?";

    return NextResponse.json({ content: aiResponse });

  } catch (error) {
    console.error('Erreur API Mistral:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}