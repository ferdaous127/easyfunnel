import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    console.log('🔍 Données reçues dans API Next.js:', { ...body, password: '[MASQUÉ]' });

    // Validation des champs requis
    if (!body.name || !body.username || !body.email || !body.password || !body.password_confirmation) {
      console.log('❌ Validation échouée - champs manquants');
      return NextResponse.json({ 
        success: false,
        message: 'Tous les champs sont requis',
        errors: {
          general: 'Veuillez remplir tous les champs'
        }
      }, { status: 400 });
    }

    // Vérification des mots de passe
    if (body.password !== body.password_confirmation) {
      console.log('❌ Validation échouée - mots de passe différents');
      return NextResponse.json({ 
        success: false,
        message: 'Les mots de passe ne correspondent pas',
        errors: {
          password_confirmation: 'Les mots de passe ne correspondent pas'
        }
      }, { status: 400 });
    }

    console.log('📤 Envoi vers Laravel...');
    
    // CORRECTION: Utiliser l'URL correcte de votre backend Laravel
    const apiRequest = await fetch(`http://127.0.0.1:8000/api/auth/register`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body)
    });
    
    console.log('📡 Réponse Laravel status:', apiRequest.status);

    // Lire la réponse comme texte d'abord
    const responseText = await apiRequest.text();
    console.log('📦 Réponse Laravel brute:', responseText.substring(0, 500));

    if (!responseText.trim()) {
      console.log('❌ Réponse vide du backend Laravel');
      return NextResponse.json({ 
        success: false,
        message: 'Le serveur backend a retourné une réponse vide'
      }, { status: 500 });
    }

    // Parser le JSON
    let apiResponse;
    try {
      apiResponse = JSON.parse(responseText);
      console.log('✅ JSON Laravel parsé avec succès:', apiResponse);
    } catch (parseError) {
      console.error('❌ Erreur parsing JSON Laravel:', parseError);
      
      return NextResponse.json({ 
        success: false,
        message: 'Réponse invalide du serveur backend',
        details: `Erreur de parsing: ${typeof parseError === 'object' && parseError !== null && 'message' in parseError ? (parseError as { message: string }).message : String(parseError)}`,
        rawResponse: responseText.substring(0, 500)
      }, { status: 500 });
    }

    // Vérifier le succès
    if (apiRequest.ok && (apiResponse.success || apiResponse.user)) {
      console.log('✅ Inscription réussie côté Laravel');
      
      // Créer la réponse Next.js
      const responseData = {
        success: true,
        message: 'Inscription réussie',
        username: apiResponse.user?.username || apiResponse.username || body.username,
        user: apiResponse.user
      };

      const res = NextResponse.json(responseData);

      // Gérer la session (optionnel, ne pas faire échouer si ça rate)
      try {
        const session = await getIronSession<SessionData>(req, res, sessionOptions);
        if (apiResponse.token) {
          session.token = apiResponse.token;
          session.user = apiResponse.user;
          await session.save();
          console.log('✅ Session sauvegardée');
        }
      } catch (sessionError) {
        console.error('⚠️ Erreur session (non bloquante):', sessionError);
        // On continue même si la session échoue
      }

      return res;
    } else {
      console.log('❌ Erreur retournée par Laravel:', apiResponse);
      
      return NextResponse.json({ 
        success: false,
        message: apiResponse.message || 'Erreur lors de l\'inscription',
        errors: apiResponse.errors || { general: 'Une erreur est survenue' }
      }, { status: apiRequest.status || 400 });
    }

  } catch (error) {
    console.error('❌ Erreur globale dans API Next.js:', error);
    
    return NextResponse.json({ 
      success: false,
      message: 'Erreur interne du serveur',
      error: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : 'Une erreur est survenue'
    }, { status: 500 });
  }
}