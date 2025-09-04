import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData } from '@/lib/session';
import { addCorsHeaders } from '@/lib/cors';

export async function OPTIONS(req: NextRequest) {
  const response = NextResponse.json({ ok: true });
  return addCorsHeaders(req, response);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    console.log('🔍 Tentative de login pour:', body.email);

    // Validation des champs requis
    if (!body.email || !body.password) {
      console.log('❌ Validation échouée - champs manquants');
      return NextResponse.json({ 
        success: false,
        message: 'Email et mot de passe requis',
        errors: {
          general: 'Veuillez remplir tous les champs'
        }
      }, { status: 400 });
    }

    console.log('📤 Envoi vers Laravel...');
    
    // Appel vers votre backend Laravel
    const apiRequest = await fetch(`http://127.0.0.1:8000/api/auth/login`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: body.email,
        password: body.password
      })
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
        details: `Erreur de parsing: ${parseError instanceof Error ? parseError.message : String(parseError)}`,
        rawResponse: responseText.substring(0, 500)
      }, { status: 500 });
    }

    // Vérifier le succès
    if (apiRequest.ok && (apiResponse.success || apiResponse.user)) {
      console.log('✅ Login réussi côté Laravel');
      
      // Créer la réponse Next.js
      const responseData = {
        success: true,
        message: 'Connexion réussie',
        username: apiResponse.user?.username || apiResponse.username,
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
        message: apiResponse.message || 'Email ou mot de passe incorrect',
        errors: apiResponse.errors || { general: 'Identifiants invalides' }
      }, { status: apiRequest.status || 401 });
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