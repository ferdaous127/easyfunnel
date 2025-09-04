'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface LeadFormProps {
  pageId?: string;
  pageTitle?: string;
  onSuccess?: (lead: any) => void;
  className?: string;
}

export default function LeadForm({ pageId, pageTitle, onSuccess, className = '' }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

// components/lead-form.tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!formData.name.trim() || !formData.email.trim()) {
    alert('Veuillez remplir tous les champs');
    return;
  }

  try {
    setSubmitting(true);

    // ✅ NOUVEAU : Utiliser la route de la page spécifique pour suivre les conversions
    const response = await fetch(`/api/pages/${pageId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        source: 'lead_form'
      })
    });

    if (response.ok) {
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '' });
        
        console.log('✅ Formulaire soumis avec succès');
        console.log('📊 Stats de la page:', result.data?.stats);
        
        if (onSuccess) {
          onSuccess(result.data);
        }
      } else {
        alert(result.message || 'Erreur lors de l\'envoi');
      }
    } else {
      alert('Erreur lors de l\'envoi du formulaire');
    }
  } catch (error) {
    console.error('❌ Erreur:', error);
    alert('Erreur de connexion');
  } finally {
    setSubmitting(false);
  }
};

  if (submitted) {
    return (
      <div className={`bg-green-50 border border-green-200 rounded-lg p-6 text-center ${className}`}>
        <div className="text-green-600 text-4xl mb-4">✅</div>
        <h3 className="text-lg font-semibold text-green-800 mb-2">Merci !</h3>
        <p className="text-green-700">
          Votre demande a été enregistrée. Nous vous contacterons bientôt !
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 border border-gray-200 ${className}`}>
      <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
        📧 Recevez notre offre spéciale !
      </h3>
      <p className="text-gray-600 text-center mb-6">
        Laissez vos coordonnées pour recevoir plus d'informations
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder="Votre nom complet"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full"
            required
          />
        </div>
        
        <div>
          <Input
            type="email"
            placeholder="votre@email.com"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            className="w-full"
            required
          />
        </div>
        
        <Button
          type="submit"
          disabled={submitting}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3"
        >
          {submitting ? 'Envoi en cours...' : '🚀 Recevoir l\'offre'}
        </Button>
      </form>
      
      <p className="text-xs text-gray-500 text-center mt-4">
        Vos données sont protégées et ne seront jamais partagées.
      </p>
    </div>
  );
}