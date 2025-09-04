// app/api/leads/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { sessionOptions, SessionData } from '@/lib/session';
import { addLead, getLeads, generateLeadId, type Lead } from '@/lib/leads-storage';
// GET - Récupérer tous les leads
export async function GET(req: NextRequest) {
  try {
    console.log('🔍 API Route - GET /api/leads');

    // ✅ Session handling (optionnel)
    let hasValidSession = false;
    try {
      const session = await getIronSession<SessionData>(
        req,
        new Response(),
        sessionOptions
      );
      hasValidSession = !!session.token;
    } catch (sessionError) {
      console.log('⚠️ Session non disponible, mais on continue');
    }

    // ✅ Données de démo (toujours présentes)
    const demoLeads: Lead[] = [
      {
        id: 'lead_demo_1',
        name: 'Marie Dubois',
        email: 'marie.dubois@example.com',
        page_id: '1',
        page_title: 'Page de vente principale',
        created_at: '2024-01-20T10:30:00Z',
        source: 'landing_page'
      },
      {
        id: 'lead_demo_2',
        name: 'Pierre Martin',
        email: 'pierre.martin@example.com',
        page_id: '2',
        page_title: 'Landing page promo',
        created_at: '2024-01-19T14:22:00Z',
        source: 'promo_page'
      },
      {
        id: 'lead_demo_3',
        name: 'Sophie Laurent',
        email: 'sophie.laurent@example.com',
        page_id: '1',
        page_title: 'Page de vente principale',
        created_at: '2024-01-18T16:45:00Z',
        source: 'landing_page'
      }
    ];

    // ✅ Combiner les leads de démo avec les leads persistants
    const persistentLeads = getLeads();
    const allLeads = [...demoLeads, ...persistentLeads];

    console.log('✅ Leads récupérés:', allLeads.length, '(démo:', demoLeads.length, ', persistants:', persistentLeads.length, ')');
    
    return NextResponse.json({ 
      success: true,
      data: allLeads,
      source: hasValidSession ? 'authenticated' : 'demo',
      total: allLeads.length
    });

  } catch (error) {
    console.error('❌ Erreur dans API Route Leads:', error);
    return NextResponse.json({ 
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}

// POST - Ajouter un nouveau lead
export async function POST(req: NextRequest) {
  try {
    console.log('🔍 API Route - POST /api/leads');

    const body = await req.json();
    console.log('📦 Données reçues:', body);

    // ✅ Validation
    const errors: any = {};
    if (!body.name || !body.name.trim()) {
      errors.name = 'Le nom est requis';
    }
    if (!body.email || !body.email.trim()) {
      errors.email = 'L\'email est requis';
    }
    if (body.email && !body.email.includes('@')) {
      errors.email = 'Format d\'email invalide';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ 
        success: false,
        message: 'Erreurs de validation',
        errors
      }, { status: 400 });
    }

    // ✅ Créer le nouveau lead
    const newLead: Lead = {
      id: generateLeadId(),
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      page_id: body.page_id || null,
      page_title: body.page_title || null,
      created_at: new Date().toISOString(),
      source: body.source || 'form_submission'
    };

    // ✅ Ajouter le lead au stockage persistant
    addLead(newLead);

    console.log('✅ Lead créé avec ID:', newLead.id, '- Email:', newLead.email);
    
    return NextResponse.json({ 
      success: true,
      data: newLead,
      message: 'Lead enregistré avec succès'
    });

  } catch (error) {
    console.error('❌ Erreur lors de la création du lead:', error);
    return NextResponse.json({ 
      success: false,
      message: 'Erreur lors de l\'enregistrement du lead'
    }, { status: 500 });
  }
}