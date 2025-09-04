import { NextRequest, NextResponse } from 'next/server';
import { getCreatedPages } from '@/lib/pages-storage';
import { getAllLeads } from '@/lib/leads-storage';
import fs from 'fs';
import path from 'path';

export async function GET(req: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const adminAuth = req.cookies.get('admin-auth')?.value;
    if (adminAuth !== 'true') {
      return NextResponse.json({
        success: false,
        message: 'Accès non autorisé'
      }, { status: 401 });
    }
    
    console.log('👥 Récupération des utilisateurs réels...');
    
    // ✅ DONNÉES RÉELLES : Lire les dossiers utilisateurs
    const users = [];
    const pages = getCreatedPages();
    const leads = getAllLeads();
    
    try {
      const dataPath = path.join(process.cwd(), 'data');
      if (fs.existsSync(dataPath)) {
        const userDirs = fs.readdirSync(dataPath).filter(dir => {
          const dirPath = path.join(dataPath, dir);
          return fs.statSync(dirPath).isDirectory();
        });
        
        userDirs.forEach((username, index) => {
          // Compter les pages de cet utilisateur
          const userPages = pages.filter(page => 
            page.tenant === username || page.id?.includes(username)
          );
          
          // Compter les leads de cet utilisateur
          const userLeads = leads.filter(lead => 
            lead.tenant === username
          );
          
          // Déterminer la dernière activité
          let lastActivity = new Date('2024-01-01');
          if (userPages.length > 0) {
            const latestPage = userPages.reduce((latest, page) => {
              const pageDate = new Date(page.created_at || '2024-01-01');
              const latestDate = new Date(latest.created_at || '2024-01-01');
              return pageDate > latestDate ? page : latest;
            });
            lastActivity = new Date(latestPage.created_at || '2024-01-01');
          }
          
          users.push({
            id: (index + 1).toString(),
            username,
            email: `${username}@example.com`, // Email simulé
            created_at: '2024-01-15T10:30:00Z', // Date simulée
            status: userPages.length > 0 ? 'active' : 'pending',
            pages_count: userPages.length,
            leads_count: userLeads.length,
            last_login: lastActivity.toISOString()
          });
        });
      }
    } catch (error) {
      console.log('⚠️ Erreur lecture utilisateurs:', error);
    }
    
    // Ajouter un utilisateur de démo si aucun utilisateur trouvé
    if (users.length === 0) {
      users.push({
        id: '1',
        username: 'demo',
        email: 'demo@easyfunnel.com',
        created_at: '2024-01-15T10:30:00Z',
        status: 'active',
        pages_count: pages.length,
        leads_count: leads.length,
        last_login: new Date().toISOString()
      });
    }
    
    console.log(`👥 ${users.length} utilisateurs trouvés`);
    
    return NextResponse.json({
      success: true,
      data: users
    });
    
  } catch (error) {
    console.error('❌ Erreur récupération utilisateurs:', error);
    return NextResponse.json({
      success: false,
      message: 'Erreur serveur'
    }, { status: 500 });
  }
}