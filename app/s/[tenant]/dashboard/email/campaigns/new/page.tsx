'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, Send, Calendar, Users, ArrowLeft, Eye, Clock, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Interface pour les leads
interface Lead {
  id: string;
  name: string;
  email: string;
  page_title?: string;
  created_at: string;
}

// Interface pour la campagne
interface CampaignData {
  name: string;
  subject: string;
  content: string;
  recipients: string[];
  scheduledDate?: string;
  sendNow: boolean;
}

export default function NewCampaignPage() {
  const params = useParams();
  const router = useRouter();
  const tenant = params?.tenant as string;
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Données de la campagne
  const [campaignData, setCampaignData] = useState<CampaignData>({
    name: '',
    subject: '',
    content: `<div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; padding: 20px;">
  <h1 style="color: #333; margin-bottom: 20px;">Bienvenue dans notre communauté !</h1>
  <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
    Merci de vous être inscrit à notre newsletter. Nous sommes ravis de vous compter parmi nous !
  </p>
  <div style="text-align: center; margin: 30px 0;">
    <a href="#" style="background: #007cba; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
      Découvrir nos services
    </a>
  </div>
  <p style="color: #999; font-size: 12px; text-align: center;">
    Vous recevez cet email car vous êtes inscrit à notre newsletter.
    <br>
    <a href="#" style="color: #999;">Se désabonner</a>
  </p>
</div>`,
    recipients: [],
    sendNow: true
  });

  // Leads disponibles
  const [availableLeads, setAvailableLeads] = useState<Lead[]>([]);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);

  // État pour le mode éditeur (simple ou html)
  const [editorMode, setEditorMode] = useState<'simple' | 'html'>('simple');

  // État pour l'éditeur simple
  const [emailStructure, setEmailStructure] = useState({
    title: '',
    message: '',
    buttonText: '',
    buttonLink: '',
    footer: '',
    themeColor: '#007cba'
  });

  // États pour les emails personnalisés
  const [customEmails, setCustomEmails] = useState<string[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  // Fonction pour valider un email
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Fonction pour ajouter un email personnalisé
  const addCustomEmail = () => {
    const email = newEmail.trim().toLowerCase();
    
    if (!email) {
      setEmailError('Veuillez saisir une adresse email');
      return;
    }
    
    if (!isValidEmail(email)) {
      setEmailError('Veuillez saisir une adresse email valide');
      return;
    }
    
    // Vérifier si l'email existe déjà
    const allEmails = [
      ...availableLeads.map(lead => lead.email),
      ...customEmails
    ];
    
    if (allEmails.includes(email)) {
      setEmailError('Cette adresse email est déjà dans la liste');
      return;
    }
    
    setCustomEmails(prev => [...prev, email]);
    setNewEmail('');
    setEmailError('');
  };

  // Fonction pour supprimer un email personnalisé
  const removeCustomEmail = (emailToRemove: string) => {
    setCustomEmails(prev => prev.filter(email => email !== emailToRemove));
  };

  // Fonction pour générer le HTML à partir de l'éditeur simple
  const generateEmailHTML = () => {
    return `
      <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="color: #333; margin-bottom: 20px;">${emailStructure.title || 'Bienvenue dans notre communauté !'}</h1>
        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">
          ${emailStructure.message || 'Merci de vous être inscrit à notre newsletter. Nous sommes ravis de vous compter parmi nous !'}
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${emailStructure.buttonLink || '#'}" style="background: ${emailStructure.themeColor}; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            ${emailStructure.buttonText || 'Découvrir nos services'}
          </a>
        </div>
        <p style="color: #999; font-size: 12px; text-align: center;">
          ${emailStructure.footer || `Vous recevez cet email car vous êtes inscrit à notre newsletter.<br><a href="#" style="color: #999;">Se désabonner</a>`}
        </p>
      </div>
    `;
  };

  // Synchroniser le contenu HTML avec l'éditeur simple
  useEffect(() => {
    if (editorMode === 'simple') {
      setCampaignData(prev => ({ ...prev, content: generateEmailHTML() }));
    }
  }, [emailStructure, editorMode]);

  // Charger les leads
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/leads', {
          method: 'GET',
          credentials: 'include'
        });
        
        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            setAvailableLeads(result.data);
            console.log('✅ Leads chargés:', result.data.length);
          }
        }
      } catch (error) {
        console.error('Erreur lors du chargement des leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  // Fonction pour passer à l'étape suivante
  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Fonction pour revenir à l'étape précédente
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Fonction pour sélectionner/désélectionner un lead
  const toggleLead = (leadId: string) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) 
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    );
  };

  // Fonction pour sélectionner tous les leads
  const selectAllLeads = () => {
    setSelectedLeads(availableLeads.map(lead => lead.id));
  };

  // Fonction pour désélectionner tous les leads
  const deselectAllLeads = () => {
    setSelectedLeads([]);
  };

  // Fonction pour créer la campagne
  const createCampaign = async () => {
    try {
      setSubmitting(true);

      // Préparer tous les emails (leads + emails personnalisés)
      const leadEmails = availableLeads
        .filter(lead => selectedLeads.includes(lead.id))
        .map(lead => lead.email);
      
      const allRecipients = [...leadEmails, ...customEmails];

      const campaignPayload = {
        ...campaignData,
        recipients: allRecipients
      };

      console.log('📧 Création de la campagne:', campaignPayload);
      console.log('📊 Total destinataires:', allRecipients.length);

      const response = await fetch('/api/email-campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(campaignPayload)
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          console.log('✅ Campagne créée:', result.data);
          
          // Rediriger vers la page email marketing avec un message de succès
          router.push(`/s/${tenant}/dashboard/email?success=created`);
        } else {
          alert(result.message || 'Erreur lors de la création');
        }
      } else {
        alert('Erreur lors de la création de la campagne');
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
      alert('Erreur de connexion');
    } finally {
      setSubmitting(false);
    }
  };

  // Validation des étapes
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return campaignData.name.trim() && campaignData.subject.trim();
      case 2:
        return campaignData.content.trim();
      case 3:
        // Accepter soit des leads sélectionnés, soit des emails personnalisés
        return selectedLeads.length > 0 || customEmails.length > 0;
      case 4:
        return campaignData.sendNow || campaignData.scheduledDate;
      default:
        return false;
    }
  };

  // Rendu des étapes
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Informations générales</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la campagne
              </label>
              <Input
                type="text"
                value={campaignData.name}
                onChange={(e) => setCampaignData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Ex: Newsletter Février 2024"
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Objet de l'email
              </label>
              <Input
                type="text"
                value={campaignData.subject}
                onChange={(e) => setCampaignData(prev => ({ ...prev, subject: e.target.value }))}
                placeholder="Ex: 🎉 Nouvelles fonctionnalités disponibles !"
                className="w-full"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-800 mb-2">💡 Conseils</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Utilisez un nom descriptif pour identifier facilement votre campagne</li>
                <li>• L'objet doit être accrocheur et donner envie d'ouvrir l'email</li>
                <li>• Évitez les mots comme "GRATUIT" ou "URGENT" qui peuvent finir en spam</li>
              </ul>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Contenu de l'email</h2>
            
            {/* Onglets pour basculer entre éditeur simple et HTML */}
            <div className="flex border-b border-gray-200">
              <button
                className={`px-4 py-2 text-sm font-medium ${
                  editorMode === 'simple' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setEditorMode('simple')}
              >
                Éditeur simple
              </button>
              <button
                className={`px-4 py-2 text-sm font-medium ${
                  editorMode === 'html' 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setEditorMode('html')}
              >
                Code HTML
              </button>
            </div>

            {editorMode === 'simple' ? (
              // Éditeur simple avec champs structurés
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre principal
                  </label>
                  <Input
                    type="text"
                    value={emailStructure.title}
                    onChange={(e) => setEmailStructure(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Ex: Bienvenue dans notre communauté !"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message principal
                  </label>
                  <textarea
                    value={emailStructure.message}
                    onChange={(e) => setEmailStructure(prev => ({ ...prev, message: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Votre message personnalisé ici..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Texte du bouton
                    </label>
                    <Input
                      type="text"
                      value={emailStructure.buttonText}
                      onChange={(e) => setEmailStructure(prev => ({ ...prev, buttonText: e.target.value }))}
                      placeholder="Ex: Découvrir nos services"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lien du bouton
                    </label>
                    <Input
                      type="url"
                      value={emailStructure.buttonLink}
                      onChange={(e) => setEmailStructure(prev => ({ ...prev, buttonLink: e.target.value }))}
                      placeholder="https://votre-site.com"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pied de page
                  </label>
                  <textarea
                    value={emailStructure.footer}
                    onChange={(e) => setEmailStructure(prev => ({ ...prev, footer: e.target.value }))}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Informations de contact, liens de désabonnement..."
                  />
                </div>

                {/* Thèmes prédéfinis */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Couleur du thème
                  </label>
                  <div className="flex gap-3">
                    {[
                      { name: 'Bleu', color: '#007cba' },
                      { name: 'Vert', color: '#059669' },
                      { name: 'Violet', color: '#7c3aed' },
                      { name: 'Rouge', color: '#dc2626' },
                      { name: 'Orange', color: '#ea580c' }
                    ].map((theme) => (
                      <button
                        key={theme.name}
                        onClick={() => setEmailStructure(prev => ({ ...prev, themeColor: theme.color }))}
                        className={`w-12 h-8 rounded border-2 ${
                          emailStructure.themeColor === theme.color ? 'border-gray-400' : 'border-gray-200'
                        }`}
                        style={{ backgroundColor: theme.color }}
                        title={theme.name}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Éditeur HTML pour les utilisateurs avancés
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code HTML personnalisé
                </label>
                <textarea
                  value={campaignData.content}
                  onChange={(e) => setCampaignData(prev => ({ ...prev, content: e.target.value }))}
                  rows={12}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                  placeholder="<div>Votre HTML personnalisé...</div>"
                />
              </div>
            )}

            {/* Aperçu en temps réel */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Eye className="w-4 h-4 mr-2" />
                Aperçu de l'email
              </h3>
              <div 
                className="bg-white border rounded p-4 max-h-60 overflow-y-auto"
                dangerouslySetInnerHTML={{ 
                  __html: editorMode === 'simple' ? generateEmailHTML() : campaignData.content 
                }}
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-800 mb-2">💡 Conseils</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Utilisez l'éditeur simple pour créer rapidement un email professionnel</li>
                <li>• Passez en mode HTML pour une personnalisation avancée</li>
                <li>• Testez toujours l'aperçu avant d'envoyer</li>
              </ul>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Destinataires</h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={selectAllLeads}
                  disabled={availableLeads.length === 0}
                >
                  Tout sélectionner
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={deselectAllLeads}
                  disabled={selectedLeads.length === 0}
                >
                  Tout désélectionner
                </Button>
              </div>
            </div>

            {/* Section pour ajouter des emails personnalisés */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                📧 Ajouter des adresses email
              </h3>
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    type="email"
                    value={newEmail}
                    onChange={(e) => {
                      setNewEmail(e.target.value);
                      setEmailError('');
                    }}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomEmail();
                      }
                    }}
                    placeholder="Saisir une adresse email (ex: client@example.com)"
                    className={`w-full ${emailError ? 'border-red-500' : ''}`}
                  />
                  {emailError && (
                    <p className="text-red-600 text-xs mt-1">{emailError}</p>
                  )}
                </div>
                <Button
                  type="button"
                  onClick={addCustomEmail}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter
                </Button>
              </div>
              
              {/* Liste des emails personnalisés ajoutés */}
              {customEmails.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-blue-800 mb-2">
                    Emails ajoutés ({customEmails.length})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {customEmails.map((email, index) => (
                      <div
                        key={index}
                        className="flex items-center bg-white border border-blue-300 rounded-full px-3 py-1"
                      >
                        <span className="text-sm text-blue-800">{email}</span>
                        <button
                          onClick={() => removeCustomEmail(email)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-600 mt-2">Chargement des leads...</p>
              </div>
            ) : (
              <div className="bg-white border rounded-lg">
                <div className="p-4 border-b bg-gray-50">
                  <p className="text-sm text-gray-600">
                    {selectedLeads.length + customEmails.length} destinataire(s) total(es)
                    {availableLeads.length > 0 && (
                      <span> • {selectedLeads.length} lead(s) sélectionné(s) sur {availableLeads.length}</span>
                    )}
                    {customEmails.length > 0 && (
                      <span> • {customEmails.length} email(s) personnalisé(s)</span>
                    )}
                  </p>
                  {(selectedLeads.length + customEmails.length) > 0 && (
                    <p className="text-xs text-blue-600 mt-1">
                      Estimation: {selectedLeads.length + customEmails.length} emails seront envoyés
                    </p>
                  )}
                </div>
                
                <div className="max-h-80 overflow-y-auto">
                  {availableLeads.length === 0 && customEmails.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p className="text-lg font-medium mb-2">Aucun destinataire</p>
                      <p className="text-sm mb-4">
                        Ajoutez des adresses email ci-dessus ou 
                        <Link 
                          href={`/s/${tenant}/dashboard/leads`}
                          className="text-blue-600 hover:text-blue-800 font-medium ml-1"
                        >
                          gérez vos leads
                        </Link>
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Section des leads existants */}
                      {availableLeads.length > 0 && (
                        <div>
                          <div className="p-3 bg-gray-100 border-b">
                            <h4 className="text-sm font-medium text-gray-700">
                              📊 Leads collectés ({availableLeads.length})
                            </h4>
                          </div>
                          {availableLeads.map((lead) => (
                            <div 
                              key={lead.id} 
                              className={`flex items-center p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                                selectedLeads.includes(lead.id) ? 'bg-blue-50 border-blue-200' : ''
                              }`}
                              onClick={() => toggleLead(lead.id)}
                            >
                              <input
                                type="checkbox"
                                checked={selectedLeads.includes(lead.id)}
                                onChange={() => toggleLead(lead.id)}
                                className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <div className="flex-grow">
                                <div className="font-medium text-gray-900">{lead.name}</div>
                                <div className="text-sm text-gray-600">{lead.email}</div>
                                {lead.page_title && (
                                  <div className="text-xs text-gray-500">Source: {lead.page_title}</div>
                                )}
                              </div>
                              <div className="text-xs text-gray-400">
                                {new Date(lead.created_at).toLocaleDateString('fr-FR')}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Section des emails personnalisés */}
                      {customEmails.length > 0 && (
                        <div>
                          <div className="p-3 bg-blue-100 border-b">
                            <h4 className="text-sm font-medium text-blue-700">
                              ✉️ Emails personnalisés ({customEmails.length})
                            </h4>
                          </div>
                          {customEmails.map((email, index) => (
                            <div 
                              key={`custom-${index}`}
                              className="flex items-center p-4 border-b bg-blue-50"
                            >
                              <div className="w-4 h-4 mr-3 bg-blue-600 rounded flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                              <div className="flex-grow">
                                <div className="font-medium text-blue-900">Email personnalisé</div>
                                <div className="text-sm text-blue-700">{email}</div>
                              </div>
                              <button
                                onClick={() => removeCustomEmail(email)}
                                className="text-red-500 hover:text-red-700 p-1"
                                title="Supprimer cet email"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Programmation d'envoi</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="send-now"
                  name="scheduling"
                  checked={campaignData.sendNow}
                  onChange={() => setCampaignData(prev => ({ ...prev, sendNow: true, scheduledDate: undefined }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor="send-now" className="text-sm font-medium text-gray-700 flex items-center">
                  <Send className="w-4 h-4 mr-2 text-blue-600" />
                  Envoyer immédiatement
                </label>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="send-later"
                  name="scheduling"
                  checked={!campaignData.sendNow}
                  onChange={() => setCampaignData(prev => ({ ...prev, sendNow: false }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <label htmlFor="send-later" className="text-sm font-medium text-gray-700 flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-orange-600" />
                  Programmer l'envoi
                </label>
              </div>
              
              {!campaignData.sendNow && (
                <div className="ml-6 pl-6 border-l-2 border-gray-200">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date et heure d'envoi
                  </label>
                  <input
                    type="datetime-local"
                    value={campaignData.scheduledDate || ''}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min={new Date().toISOString().slice(0, 16)}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    L'email sera automatiquement envoyé à la date et heure spécifiées
                  </p>
                </div>
              )}
            </div>

            {/* Résumé de la campagne */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Résumé de votre campagne
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div><strong>Nom :</strong> {campaignData.name || 'Non défini'}</div>
                  <div><strong>Objet :</strong> {campaignData.subject || 'Non défini'}</div>
                </div>
                <div>
                  <div><strong>Destinataires :</strong> {selectedLeads.length + customEmails.length} contact(s)</div>
                  <div>
                    <strong>Envoi :</strong> {' '}
                    {campaignData.sendNow 
                      ? '🚀 Immédiat' 
                      : campaignData.scheduledDate 
                        ? `📅 ${new Date(campaignData.scheduledDate).toLocaleString('fr-FR')}`
                        : '⏰ Non programmé'
                    }
                  </div>
                </div>
              </div>
            </div>

            {campaignData.sendNow && (selectedLeads.length + customEmails.length) > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <div className="text-yellow-600 mt-0.5">⚠️</div>
                  <div className="ml-3 text-sm">
                    <h4 className="font-medium text-yellow-800">Attention</h4>
                    <p className="text-yellow-700">
                      Votre campagne sera envoyée immédiatement à {selectedLeads.length + customEmails.length} destinataire(s). 
                      Cette action ne peut pas être annulée.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <Link
                href={`/s/${tenant}/dashboard/email`}
                className="text-gray-600 hover:text-blue-600 transition-colors flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Email Marketing
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Nouvelle campagne</h1>
                <p className="text-sm text-gray-500">Étape {currentStep} sur 4</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex justify-between items-center">
              {[
                { step: 1, label: 'Informations', icon: Mail },
                { step: 2, label: 'Contenu', icon: Eye },
                { step: 3, label: 'Destinataires', icon: Users },
                { step: 4, label: 'Envoi', icon: Send }
              ].map(({ step, label, icon: Icon }) => (
                <div key={step} className="flex items-center">
                  <div className={`flex items-center ${step < 4 ? 'flex-1' : ''}`}>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                        step <= currentStep
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="ml-3 text-sm">
                      <div className={`font-medium ${step <= currentStep ? 'text-blue-600' : 'text-gray-500'}`}>
                        {label}
                      </div>
                    </div>
                  </div>
                  {step < 4 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          {renderStep()}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Précédent
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Suivant
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </Button>
            ) : (
              <Button
                onClick={createCampaign}
                disabled={submitting || !canProceed()}
                className="bg-green-600 hover:bg-green-700"
              >
                {submitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Création...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Send className="w-4 h-4 mr-2" />
                    {campaignData.sendNow ? 'Créer et envoyer' : 'Créer la campagne'}
                  </div>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}