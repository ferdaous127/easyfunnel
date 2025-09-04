import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

interface RouteParams {
  params: Promise<{ tenant: string }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { tenant } = await params;
    
    console.log('🔍 API Tenants - Récupération des données pour le tenant:', tenant);
    
    // Optionnel : Vérifier la session
    const session = await getIronSession<SessionData>(
      request,
      new Response(),
      sessionOptions
    );
    
    console.log('  - Session présente:', !!session.token);
    console.log('  - User de la session:', session.user?.username);
    
    // Pour l'instant, retourner des données simulées
    // Plus tard, vous pourrez les récupérer depuis votre backend Laravel
    const tenantData = {
      id: 1,
      username: tenant,
      name: tenant.charAt(0).toUpperCase() + tenant.slice(1),
      email: `${tenant}@example.com`,
      created_at: new Date().toISOString(),
      settings: {
        theme: 'pink',
        customDomain: null,
        features: ['landing-pages', 'analytics', 'email-marketing']
      },
      stats: {
        totalPages: 0,
        totalVisits: 0,
        totalConversions: 0,
        totalRevenue: 0
      },
      subscription: {
        plan: 'free',
        status: 'active',
        expires_at: null
      }
    };

    console.log('✅ Données tenant retournées:', {
      username: tenantData.username,
      name: tenantData.name,
      email: tenantData.email
    });

    return NextResponse.json({
      success: true,
      tenant: tenantData
    });

  } catch (error) {
    console.error('❌ Erreur API tenant:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la récupération du tenant',
      error: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : 'Erreur interne'
    }, { status: 500 });
  }
}

// Optionnel : Méthodes pour modifier les données du tenant
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { tenant } = await params;
    const body = await request.json();
    
    console.log('🔄 API Tenants - Mise à jour pour:', tenant, body);
    
    // Ici vous pourriez faire un appel vers votre backend Laravel
    // pour mettre à jour les données du tenant
    
    return NextResponse.json({
      success: true,
      message: 'Tenant mis à jour avec succès',
      tenant: {
        username: tenant,
        ...body,
        updated_at: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Erreur mise à jour tenant:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Erreur lors de la mise à jour du tenant'
    }, { status: 500 });
  }
}