import { NextRequest, NextResponse } from 'next/server';
import { getCreatedPages } from '@/lib/pages-storage';

// GET - Récupérer une page publique par tenant et slug
export async function GET(
  req: NextRequest,
  { params }: { params: { tenant: string; slug: string } }
) {
  try {
    const { tenant, slug } = params;
    
    console.log('🔍 Recherche page publique:', { tenant, slug });

    // Récupérer toutes les pages créées
    const allPages = getCreatedPages();
    
    // ✅ CORRECTION : Pages de démo avec slugs corrects
    const demoPages = [
      {
        id: '1',
        title: 'Page de vente principale',
        slug: 'vente-principale',
        content: `
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 80px 40px; text-align: center; border-radius: 15px; margin-bottom: 40px;">
            <h1 style="font-size: 48px; margin-bottom: 20px; font-weight: bold;">🚀 Transformez Votre Business</h1>
            <p style="font-size: 20px; margin-bottom: 30px; opacity: 0.9;">La solution complète pour automatiser vos ventes en ligne</p>
            <button style="background: #ff6b6b; color: white; padding: 20px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer;">
              Commencer maintenant - 29€/mois
            </button>
          </div>
        `,
        published: true,
        tenant: tenant
      },
      {
        id: '2',
        title: 'Landing page promo',
        slug: 'promo-speciale',
        content: `
          <div style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%); color: white; padding: 80px 40px; text-align: center; border-radius: 15px; margin-bottom: 40px;">
            <h1 style="font-size: 48px; margin-bottom: 20px; font-weight: bold;">⏰ OFFRE LIMITÉE</h1>
            <p style="font-size: 24px; margin-bottom: 30px; opacity: 0.9;">50% de réduction - Plus que 24h !</p>
            <div style="background: rgba(255,255,255,0.2); padding: 30px; border-radius: 15px; margin: 30px 0;">
              <div style="font-size: 48px; font-weight: bold; margin-bottom: 10px;">14€/mois</div>
              <div style="font-size: 18px; opacity: 0.8; text-decoration: line-through;">au lieu de 29€/mois</div>
            </div>
            <button style="background: white; color: #ff6b6b; padding: 20px 40px; border: none; border-radius: 50px; font-size: 20px; font-weight: bold; cursor: pointer;">
              ⚡ PROFITER MAINTENANT
            </button>
          </div>
        `,
        published: false,
        tenant: tenant
      },
      {
        id: '3',
        title: 'Page de contact',
        slug: 'contact',
        content: `
          <div style="background: #f8f9fa; padding: 60px 40px; text-align: center; border-radius: 15px; margin-bottom: 40px;">
            <h1 style="font-size: 36px; margin-bottom: 20px; color: #2c3e50;">📞 Contactez-nous</h1>
            <p style="font-size: 18px; color: #7f8c8d; margin-bottom: 40px;">
              Notre équipe est là pour vous aider à réussir
            </p>
          </div>
          
          <div style="max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <h2 style="text-align: center; margin-bottom: 30px; color: #2c3e50;">Envoyez-nous un message</h2>
            
            <form style="space-y: 20px;">
              <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #2c3e50;">Nom complet</label>
                <input type="text" style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 16px;" placeholder="Votre nom">
              </div>
              
              <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #2c3e50;">Email</label>
                <input type="email" style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 16px;" placeholder="votre@email.com">
              </div>
              
              <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #2c3e50;">Sujet</label>
                <input type="text" style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 16px;" placeholder="Sujet de votre message">
              </div>
              
              <div style="margin-bottom: 30px;">
                <label style="display: block; margin-bottom: 8px; font-weight: bold; color: #2c3e50;">Message</label>
                <textarea style="width: 100%; padding: 12px; border: 2px solid #e1e5e9; border-radius: 8px; font-size: 16px; height: 120px; resize: vertical;" placeholder="Décrivez votre demande..."></textarea>
              </div>
              
              <div style="text-align: center;">
                <button type="submit" style="background: #007bff; color: white; padding: 15px 40px; border: none; border-radius: 8px; font-size: 18px; font-weight: bold; cursor: pointer; transition: background 0.3s;">
                  📧 Envoyer le message
                </button>
              </div>
            </form>
          </div>
          
          <div style="margin-top: 60px; text-align: center; background: #f8f9fa; padding: 40px; border-radius: 15px;">
            <h3 style="margin-bottom: 30px; color: #2c3e50;">Autres moyens de nous contacter</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px; margin-top: 30px;">
              <div style="text-align: center;">
                <div style="font-size: 48px; margin-bottom: 15px;">📧</div>
                <h4 style="margin-bottom: 10px; color: #2c3e50;">Email</h4>
                <p style="color: #7f8c8d;">contact@easyfunnel.com</p>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 48px; margin-bottom: 15px;">📞</div>
                <h4 style="margin-bottom: 10px; color: #2c3e50;">Téléphone</h4>
                <p style="color: #7f8c8d;">+33 1 23 45 67 89</p>
              </div>
              <div style="text-align: center;">
                <div style="font-size: 48px; margin-bottom: 15px;">💬</div>
                <h4 style="margin-bottom: 10px; color: #2c3e50;">Chat en direct</h4>
                <p style="color: #7f8c8d;">Disponible 24h/7j</p>
              </div>
            </div>
          </div>
        `,
        published: true,
        tenant: tenant
      }
    ];

    // Combiner toutes les pages
    const allAvailablePages = [...allPages, ...demoPages];
    
    console.log('📋 Pages disponibles:', allAvailablePages.map(p => ({ id: p.id, slug: p.slug, published: p.published })));
    
    // ✅ CORRECTION : Trouver la page correspondante (publiée uniquement)
    const page = allAvailablePages.find(p => p.slug === slug && p.published);
    
    if (!page) {
      console.log('❌ Page non trouvée ou non publiée pour slug:', slug);
      return NextResponse.json({
        success: false,
        message: 'Page non trouvée ou non publiée'
      }, { status: 404 });
    }

    // Ajouter le tenant à la page si ce n'est pas déjà fait
    const pageWithTenant = { ...page, tenant };
    
    console.log('✅ Page publique trouvée:', page.title);
    
    return NextResponse.json({
      success: true,
      data: pageWithTenant
    });

  } catch (error) {
    console.error('❌ Erreur lors de la récupération de la page publique:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}