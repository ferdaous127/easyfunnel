'use client';

import { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  RefreshCw, 
  Server, 
  Clock,
  ExternalLink,
  Play
} from 'lucide-react';

interface TestResult {
  endpoint: string;
  method: string;
  status: 'success' | 'error' | 'warning';
  message: string;
  details?: any;
  responseTime?: number;
}

interface TestResponse {
  success: boolean;
  timestamp: string;
  backendUrl: string;
  environment: {
    NODE_ENV: string;
    NEXT_PUBLIC_API_URL: string;
    BACKEND_API_URL: string;
  };
  summary: {
    total: number;
    success: number;
    warning: number;
    error: number;
    averageResponseTime: number;
  };
  results: TestResult[];
}

export default function ApiTestPage() {
  const [testResults, setTestResults] = useState<TestResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runTests = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('🧪 Lancement des tests API...');
      
      const response = await fetch('/api/test', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      setTestResults(data);
      console.log('✅ Tests terminés:', data);
      
    } catch (err) {
      console.error('❌ Erreur lors des tests:', err);
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Test de l'API Backend
        </h1>
        <p className="text-gray-600">
          Vérifiez la connectivité et le bon fonctionnement de votre backend Laravel
        </p>
      </div>

      {/* Bouton de test */}
      <div className="mb-6">
        <button
          onClick={runTests}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Tests en cours...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Lancer les tests
            </>
          )}
        </button>
      </div>

      {/* Erreur */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-600" />
            <h3 className="font-semibold text-red-800">Erreur lors des tests</h3>
          </div>
          <p className="text-red-700 mt-2">{error}</p>
        </div>
      )}

      {/* Résultats */}
      {testResults && (
        <div className="space-y-6">
          {/* Résumé */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Résumé des tests</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {testResults.summary.success}
                </div>
                <div className="text-sm text-gray-600">Succès</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {testResults.summary.warning}
                </div>
                <div className="text-sm text-gray-600">Avertissements</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {testResults.summary.error}
                </div>
                <div className="text-sm text-gray-600">Erreurs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {testResults.summary.averageResponseTime}ms
                </div>
                <div className="text-sm text-gray-600">Temps moyen</div>
              </div>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Backend URL:</strong> {testResults.backendUrl}</p>
              <p><strong>Environnement:</strong> {testResults.environment.NODE_ENV}</p>
              <p><strong>Timestamp:</strong> {new Date(testResults.timestamp).toLocaleString('fr-FR')}</p>
            </div>
          </div>

          {/* Résultats détaillés */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Résultats détaillés</h2>
            
            <div className="space-y-4">
              {testResults.results.map((result, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${getStatusColor(result.status)}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(result.status)}
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {result.method} {result.endpoint}
                        </h3>
                        <p className="text-sm text-gray-600">{result.message}</p>
                      </div>
                    </div>
                    
                    {result.responseTime && (
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        {result.responseTime}ms
                      </div>
                    )}
                  </div>
                  
                  {result.details && (
                    <div className="mt-3 p-3 bg-gray-100 rounded text-sm">
                      <strong>Détails:</strong>
                      <pre className="mt-1 whitespace-pre-wrap text-xs overflow-auto">
                        {typeof result.details === 'string' 
                          ? result.details 
                          : JSON.stringify(result.details, null, 2)
                        }
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Configuration */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Configuration</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">NODE_ENV:</span>
                <span className="font-mono">{testResults.environment.NODE_ENV}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">NEXT_PUBLIC_API_URL:</span>
                <span className="font-mono">{testResults.environment.NEXT_PUBLIC_API_URL || 'Non défini'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">BACKEND_API_URL:</span>
                <span className="font-mono">{testResults.environment.BACKEND_API_URL || 'Non défini'}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={runTests}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Relancer les tests
            </button>
            
            <button
              onClick={() => window.open('http://127.0.0.1:8000', '_blank')}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Ouvrir Laravel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}