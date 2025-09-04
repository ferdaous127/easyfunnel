import { NextRequest, NextResponse } from "next/server";

interface TestResult {
  endpoint: string;
  method: string;
  status: 'success' | 'error' | 'warning';
  message: string;
  details?: any;
  responseTime?: number;
}

export async function GET(req: NextRequest) {
  console.log('🧪 Test API - Démarrage des tests');
  
  const results: TestResult[] = [];
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
  
  // Test 1: Vérifier si le serveur Laravel répond
  const testLaravelServer = async (): Promise<TestResult> => {
    const startTime = Date.now();
    try {
      const response = await fetch(`${baseUrl.replace('/api', '')}/`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      
      const responseTime = Date.now() - startTime;
      
      if (response.ok) {
        return {
          endpoint: 'Laravel Server',
          method: 'GET',
          status: 'success',
          message: 'Serveur Laravel accessible',
          responseTime
        };
      } else {
        return {
          endpoint: 'Laravel Server',
          method: 'GET',
          status: 'error',
          message: `Serveur Laravel inaccessible (${response.status})`,
          responseTime
        };
      }
    } catch (error) {
      return {
        endpoint: 'Laravel Server',
        method: 'GET',
        status: 'error',
        message: 'Impossible de joindre le serveur Laravel',
        details: error instanceof Error ? error.message : String(error),
        responseTime: Date.now() - startTime
      };
    }
  };

  // Test 2: Test de l'endpoint d'authentification
  const testAuthEndpoint = async (): Promise<TestResult> => {
    const startTime = Date.now();
    try {
      const response = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'wrongpassword'
        })
      });
      
      const responseTime = Date.now() - startTime;
      const data = await response.text();
      
      // On s'attend à une erreur 401 ou 422 pour un mauvais mot de passe
      if (response.status === 401 || response.status === 422) {
        return {
          endpoint: '/auth/login',
          method: 'POST',
          status: 'success',
          message: 'Endpoint d\'authentification fonctionnel',
          details: 'Retourne bien une erreur pour des identifiants invalides',
          responseTime
        };
      } else {
        return {
          endpoint: '/auth/login',
          method: 'POST',
          status: 'warning',
          message: `Réponse inattendue (${response.status})`,
          details: data.substring(0, 200),
          responseTime
        };
      }
    } catch (error) {
      return {
        endpoint: '/auth/login',
        method: 'POST',
        status: 'error',
        message: 'Endpoint d\'authentification inaccessible',
        details: error instanceof Error ? error.message : String(error),
        responseTime: Date.now() - startTime
      };
    }
  };

  // Test 3: Test de l'endpoint pages
  const testPagesEndpoint = async (): Promise<TestResult> => {
    const startTime = Date.now();
    try {
      const response = await fetch(`${baseUrl}/pages`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      
      const responseTime = Date.now() - startTime;
      
      // On s'attend à une erreur 401 sans token
      if (response.status === 401) {
        return {
          endpoint: '/pages',
          method: 'GET',
          status: 'success',
          message: 'Endpoint pages protégé correctement',
          details: 'Retourne bien 401 sans authentification',
          responseTime
        };
      } else {
        const data = await response.text();
        return {
          endpoint: '/pages',
          method: 'GET',
          status: 'warning',
          message: `Réponse inattendue (${response.status})`,
          details: data.substring(0, 200),
          responseTime
        };
      }
    } catch (error) {
      return {
        endpoint: '/pages',
        method: 'GET',
        status: 'error',
        message: 'Endpoint pages inaccessible',
        details: error instanceof Error ? error.message : String(error),
        responseTime: Date.now() - startTime
      };
    }
  };

  // Test 4: Test de l'endpoint analytics
  const testAnalyticsEndpoint = async (): Promise<TestResult> => {
    const startTime = Date.now();
    try {
      const response = await fetch(`${baseUrl}/analytics`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      
      const responseTime = Date.now() - startTime;
      
      // On s'attend à une erreur 401 sans token
      if (response.status === 401) {
        return {
          endpoint: '/analytics',
          method: 'GET',
          status: 'success',
          message: 'Endpoint analytics protégé correctement',
          details: 'Retourne bien 401 sans authentification',
          responseTime
        };
      } else {
        const data = await response.text();
        return {
          endpoint: '/analytics',
          method: 'GET',
          status: 'warning',
          message: `Réponse inattendue (${response.status})`,
          details: data.substring(0, 200),
          responseTime
        };
      }
    } catch (error) {
      return {
        endpoint: '/analytics',
        method: 'GET',
        status: 'error',
        message: 'Endpoint analytics inaccessible',
        details: error instanceof Error ? error.message : String(error),
        responseTime: Date.now() - startTime
      };
    }
  };

  // Test 5: Test des variables d'environnement
  const testEnvironmentVariables = (): TestResult => {
    const envVars = {
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
      BACKEND_API_URL: process.env.BACKEND_API_URL,
      NODE_ENV: process.env.NODE_ENV
    };
    
    const missing = Object.entries(envVars)
      .filter(([key, value]) => !value && key !== 'BACKEND_API_URL')
      .map(([key]) => key);
    
    if (missing.length === 0) {
      return {
        endpoint: 'Environment Variables',
        method: 'CHECK',
        status: 'success',
        message: 'Variables d\'environnement configurées',
        details: envVars
      };
    } else {
      return {
        endpoint: 'Environment Variables',
        method: 'CHECK',
        status: 'warning',
        message: `Variables manquantes: ${missing.join(', ')}`,
        details: envVars
      };
    }
  };

  // Exécuter tous les tests
  results.push(testEnvironmentVariables());
  results.push(await testLaravelServer());
  results.push(await testAuthEndpoint());
  results.push(await testPagesEndpoint());
  results.push(await testAnalyticsEndpoint());

  // Résumé des tests
  const summary = {
    total: results.length,
    success: results.filter(r => r.status === 'success').length,
    warning: results.filter(r => r.status === 'warning').length,
    error: results.filter(r => r.status === 'error').length,
    averageResponseTime: Math.round(
      results.reduce((sum, r) => sum + (r.responseTime || 0), 0) / results.length
    )
  };

  console.log('✅ Tests terminés:', summary);

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    backendUrl: baseUrl,
    environment: {
      NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
      BACKEND_API_URL: process.env.BACKEND_API_URL
    },
    summary,
    results
  });
}