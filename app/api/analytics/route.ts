import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function GET(req: NextRequest) {
    try {
        console.log('🔍 API Route - GET /api/analytics');

        const session = await getIronSession<SessionData>(
            req,
            new Response(),
            sessionOptions
        );
        
        if (!session.token) {
            console.log('❌ Pas de token de session');
            return NextResponse.json({ 
                error: "Session non trouvée",
                message: "Vous devez être connecté pour accéder aux analytics"
            }, { status: 401 });
        }

        // Récupérer les paramètres de requête
        const { searchParams } = new URL(req.url);
        const range = searchParams.get('range') || '7d';

        console.log('📊 Paramètres reçus:', { range, hasToken: !!session.token });

        // Essayer d'appeler le backend Laravel
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
        const fullUrl = `${backendUrl}/analytics?range=${range}`;
        
        console.log('🔗 Tentative d\'appel backend:', fullUrl);
        
        try {
            const apiRequest = await fetch(fullUrl, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${session.token}`,
                },
            });
            
            console.log('📡 Réponse backend status:', apiRequest.status);
            
            if (apiRequest.ok) {
                const apiResponse = await apiRequest.json();
                console.log('✅ Analytics récupérés depuis Laravel');
                
                return NextResponse.json({ 
                    success: true,
                    data: apiResponse.data || apiResponse,
                    source: 'backend'
                });
            }
        } catch (backendError) {
            console.log('⚠️ Backend Laravel non disponible:', backendError);
        }

        // Fallback vers données de démonstration
        console.log('🔄 Utilisation des données de démonstration');
        const demoData = getDemoAnalyticsData(range);
        
        return NextResponse.json({ 
            success: true,
            data: demoData,
            source: 'demo',
            message: 'Données de démonstration (backend non disponible)'
        });

    } catch (error) {
        console.error('❌ Erreur dans API Route Analytics:', error);
        
        // En cas d'erreur, retourner des données de démo
        const { searchParams } = new URL(req.url);
        const range = searchParams.get('range') || '7d';
        const demoData = getDemoAnalyticsData(range);
        
        return NextResponse.json({ 
            success: true,
            data: demoData,
            source: 'demo',
            message: 'Données de démonstration (erreur serveur)'
        });
    }
}

// Fonction pour générer des données de démonstration
function getDemoAnalyticsData(range: string) {
    const now = new Date();
    const days = range === '30d' ? 30 : range === '90d' ? 90 : 7;
    
    // Générer des données dynamiques
    const chartData = [];
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        chartData.push({
            date: date.toISOString().split('T')[0],
            visitors: Math.floor(Math.random() * 200) + 100,
            pageViews: Math.floor(Math.random() * 400) + 200,
            conversions: Math.floor(Math.random() * 20) + 5
        });
    }
    
    const totalVisitors = chartData.reduce((sum, day) => sum + day.visitors, 0);
    const totalPageViews = chartData.reduce((sum, day) => sum + day.pageViews, 0);
    const totalConversions = chartData.reduce((sum, day) => sum + day.conversions, 0);
    
    return {
        overview: {
            totalVisitors,
            totalPageViews,
            conversionRate: parseFloat(((totalConversions / totalPageViews) * 100).toFixed(1)),
            averageTimeOnSite: '2m 34s',
            bounceRate: 68.5
        },
        trends: {
            visitors: { 
                current: totalVisitors, 
                previous: Math.floor(totalVisitors * 0.85), 
                change: 14.5 
            },
            pageViews: { 
                current: totalPageViews, 
                previous: Math.floor(totalPageViews * 0.91), 
                change: 9.1 
            },
            conversions: { 
                current: totalConversions, 
                previous: Math.floor(totalConversions * 0.79), 
                change: 26.8 
            },
            revenue: { 
                current: totalConversions * 55, 
                previous: Math.floor(totalConversions * 55 * 0.73), 
                change: 27.4 
            }
        },
        topPages: [
            {
                id: '1',
                title: 'Page de vente principale',
                slug: 'vente-principale',
                views: Math.floor(totalPageViews * 0.32),
                conversions: Math.floor(totalConversions * 0.44),
                conversionRate: 1.9
            },
            {
                id: '2',
                title: 'Landing page formation',
                slug: 'formation-marketing',
                views: Math.floor(totalPageViews * 0.22),
                conversions: Math.floor(totalConversions * 0.35),
                conversionRate: 2.1
            },
            {
                id: '3',
                title: 'Ebook gratuit',
                slug: 'ebook-gratuit',
                views: Math.floor(totalPageViews * 0.14),
                conversions: Math.floor(totalConversions * 0.15),
                conversionRate: 1.5
            }
        ],
        chartData,
        period: range,
        generatedAt: new Date().toISOString()
    };
}