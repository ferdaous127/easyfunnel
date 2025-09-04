'use client'
import { useState } from 'react';
import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Heart, ArrowRight, Edit3, Zap, CreditCard, BarChart3, Mail, Globe,
  Play, Shield, Award, Clock, Star, Check, TrendingUp, MessageCircle,
  Sparkles
} from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import { FeatureShowcase } from "@/components/feature-showcase"
import { TestimonialCard } from "@/components/testimonial-card"
import { FAQSection } from "@/components/faq-section"
import Footer from "./components/Footer"

// 🎨 Composant visuel EditorPreview pour remplacer l'image placeholder
const EditorPreview = () => (
  <div className="bg-gradient-to-br from-pink-50 to-rose-100 rounded-2xl p-8 shadow-xl">
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header simulé d'un éditeur */}
      <div className="bg-gray-800 p-4 flex items-center gap-3">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-white text-sm font-medium">EasyFunnel Editor</div>
        <div className="ml-auto flex gap-2">
          <div className="bg-gray-700 px-3 py-1 rounded text-xs text-gray-300">Aperçu</div>
          <div className="bg-pink-600 px-3 py-1 rounded text-xs text-white">Publier</div>
        </div>
      </div>
      
      {/* Zone d'édition simulée */}
      <div className="p-6 bg-gray-50">
        {/* Hero section simulée */}
        <div className="bg-white rounded-lg p-6 mb-4 border-2 border-dashed border-pink-300 hover:border-pink-500 transition-colors">
          <div className="h-8 bg-gradient-to-r from-pink-200 to-rose-200 rounded mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="flex gap-2">
            <div className="h-10 bg-pink-500 rounded px-4 flex items-center text-white text-sm font-medium">
              Acheter maintenant
            </div>
            <div className="h-10 bg-gray-200 rounded px-4 flex items-center text-gray-600 text-sm">
              En savoir plus
            </div>
          </div>
        </div>

        {/* Section produits simulée */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded h-16 flex items-center justify-center">
              <div className="w-8 h-8 bg-blue-500 rounded"></div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded h-16 flex items-center justify-center">
              <div className="w-8 h-8 bg-green-500 rounded"></div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded h-16 flex items-center justify-center">
              <div className="w-8 h-8 bg-purple-500 rounded"></div>
            </div>
          </div>
        </div>

        {/* Footer simulé */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="h-3 bg-gray-600 rounded w-1/4 mb-2"></div>
          <div className="h-2 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    </div>
    
    {/* Éléments drag & drop simulés */}
    <div className="mt-6 flex gap-2 flex-wrap">
      <div className="bg-white rounded-lg p-3 shadow-md border-2 border-dashed border-pink-300 hover:border-pink-500 transition-colors cursor-pointer">
        <Edit3 className="w-5 h-5 text-gray-500 mb-1" />
        <div className="text-xs text-gray-500 font-medium">Texte</div>
      </div>
      <div className="bg-white rounded-lg p-3 shadow-md border-2 border-dashed border-pink-300 hover:border-pink-500 transition-colors cursor-pointer">
        <CreditCard className="w-5 h-5 text-gray-500 mb-1" />
        <div className="text-xs text-gray-500 font-medium">Bouton</div>
      </div>
      <div className="bg-white rounded-lg p-3 shadow-md border-2 border-dashed border-pink-300 hover:border-pink-500 transition-colors cursor-pointer">
        <BarChart3 className="w-5 h-5 text-gray-500 mb-1" />
        <div className="text-xs text-gray-500 font-medium">Image</div>
      </div>
      <div className="bg-white rounded-lg p-3 shadow-md border-2 border-dashed border-pink-300 hover:border-pink-500 transition-colors cursor-pointer">
        <Mail className="w-5 h-5 text-gray-500 mb-1" />
        <div className="text-xs text-gray-500 font-medium">Formulaire</div>
      </div>
    </div>

    {/* Indicateur de performance */}
    <div className="mt-4 bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Taux de conversion</span>
        <span className="text-lg font-bold text-green-600">+127%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{width: '78%'}}></div>
      </div>
    </div>
  </div>
)

// 🎨 Composant visuel pour automatisation email
const EmailAutomationPreview = () => (
  <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 shadow-xl">
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header Email Dashboard */}
      <div className="bg-indigo-600 p-4 flex items-center gap-3">
        <Mail className="w-6 h-6 text-white" />
        <div className="text-white text-sm font-medium">Email Campaign Manager</div>
        <div className="ml-auto bg-indigo-500 px-3 py-1 rounded text-xs text-white">Actif</div>
      </div>
      
      {/* Flux d'automation simulé */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-800">Séquence de bienvenue</h4>
          <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">En cours</div>
        </div>
        
        {/* Flow visualization */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">1</div>
            <div className="flex-1 bg-blue-50 p-3 rounded-lg">
              <div className="text-sm font-medium">Email de bienvenue</div>
              <div className="text-xs text-gray-500">Envoyé immédiatement</div>
            </div>
            <div className="text-green-600 text-sm">98% ouvert</div>
          </div>
          
          <div className="ml-4 w-px h-4 bg-gray-300"></div>
          
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs">2</div>
            <div className="flex-1 bg-purple-50 p-3 rounded-lg">
              <div className="text-sm font-medium">Guide gratuit</div>
              <div className="text-xs text-gray-500">Envoyé après 3 jours</div>
            </div>
            <div className="text-green-600 text-sm">85% ouvert</div>
          </div>
          
          <div className="ml-4 w-px h-4 bg-gray-300"></div>
          
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">3</div>
            <div className="flex-1 bg-pink-50 p-3 rounded-lg">
              <div className="text-sm font-medium">Offre spéciale</div>
              <div className="text-xs text-gray-500">Envoyé après 7 jours</div>
            </div>
            <div className="text-green-600 text-sm">72% ouvert</div>
          </div>
        </div>
        
        {/* Stats rapides */}
        <div className="mt-6 bg-gray-50 rounded-lg p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-blue-600">1,247</div>
              <div className="text-xs text-gray-500">Abonnés actifs</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">34%</div>
              <div className="text-xs text-gray-500">Taux conversion</div>
            </div>
            <div>
              <div className="text-lg font-bold text-purple-600">€12,580</div>
              <div className="text-xs text-gray-500">Revenus générés</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
       const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setMessage("📧 Vous êtes bien abonné. Vérifiez votre boite mail !");
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.message || "Erreur lors de l’inscription.");
      }
    } catch {
      setStatus('error');
      setMessage("Erreur lors de l’inscription.");
    }
  };

  const router = useRouter()

  // Gestionnaires d'événements pour la navigation
  const handleLoginClick = () => {
    router.push('/login')
  }

  const handleRegisterClick = () => {
    router.push('/register')
  }

  // Gestionnaire pour la démo
  const handleDemoClick = () => {
    
    
    // Rediriger vers une page de démo
     router.push('/documentation')
  }

  const features = [
    {
      icon: Edit3,
      title: "Éditeur drag & drop intuitif",
      description: "Créez des pages professionnelles sans code avec notre éditeur visuel révolutionnaire",
      color: "bg-rose-100 text-rose-600",
    },
    {
      icon: Zap,
      title: "Catalogue produits intelligent",
      description: "Gérez ebooks, formations et abonnements avec un système de gestion avancé",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: CreditCard,
      title: "Paiements Stripe intégrés",
      description: "Acceptez tous types de paiements avec la sécurité bancaire de niveau 1",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: BarChart3,
      title: "Analytics en temps réel",
      description: "Tableaux de bord avancés avec métriques de conversion et ROI détaillés",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Mail,
      title: "Email marketing automation",
      description: "Séquences automatisées, segmentation avancée et A/B testing intégré",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Globe,
      title: "Domaines personnalisés",
      description: "SSL gratuit, CDN mondial et performance optimisée pour vos pages",
      color: "bg-teal-100 text-teal-600",
    },
  ]

  const stats = [
    { number: 15000, suffix: "+", label: "Entrepreneurs actifs" },
    { number: 2.5, suffix: "M€", label: "Revenus générés" },
    { number: 98, suffix: "%", label: "Taux de satisfaction" },
    { number: 24, suffix: "h", label: "Support disponible" },
  ]

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Coach en développement personnel",
      content:
        "J'ai multiplié mes revenus par 3 en 6 mois grâce à cette plateforme. L'interface est intuitive et le support exceptionnel !",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
    {
      name: "Thomas Martin",
      role: "Créateur de formations en ligne",
      content:
        "Enfin une solution complète ! Fini les outils dispersés, tout est centralisé et ça fonctionne parfaitement.",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
    {
      name: "Sophie Laurent",
      role: "Auteure d'ebooks",
      content:
        "Les templates sont magnifiques et les conversions ont augmenté de 40% depuis que j'utilise cette plateforme.",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
    },
  ]

  const pricingPlans = [
    {
      name: "Starter",
      price: "0€",
      period: "Gratuit à vie",
      description: "Parfait pour commencer",
      features: [
        "1 page de vente",
        "Jusqu'à 100 visiteurs/mois",
        "Paiements Stripe",
        "Support email",
        "Templates de base",
      ],
      cta: "Commencer gratuitement",
      popular: false,
    },
    {
      name: "Pro",
      price: "29€",
      period: "/mois",
      description: "Pour les entrepreneurs sérieux",
      features: [
        "Pages illimitées",
        "Visiteurs illimités",
        "Email marketing avancé",
        "Analytics détaillés",
        "Domaine personnalisé",
        "Support prioritaire",
        "A/B testing",
      ],
      cta: "Essayer 14 jours gratuits",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "99€",
      period: "/mois",
      description: "Pour les équipes et agences",
      features: [
        "Tout du plan Pro",
        "Comptes équipe illimités",
        "White-label complet",
        "API personnalisée",
        "Manager dédié",
        "Formation personnalisée",
        "SLA 99.9%",
      ],
      cta: "Contacter l'équipe",
      popular: false,
    },
  ]

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-rose-500 to-pink-600 p-2 rounded-xl">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
              EasyFunnel
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#fonctionnalites" className="text-gray-600 hover:text-rose-600 transition-colors font-medium">
              Fonctionnalités
            </Link>
            <Link href="#pour-qui" className="text-gray-600 hover:text-rose-600 transition-colors font-medium">
              Solutions
            </Link>
            <Link href="#tarifs" className="text-gray-600 hover:text-rose-600 transition-colors font-medium">
              Tarifs
            </Link>
            <Link href="#temoignages" className="text-gray-600 hover:text-rose-600 transition-colors font-medium">
              Témoignages
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              className="text-gray-600 hover:text-rose-600"
              onClick={handleLoginClick}
            >
              Connexion
            </Button>
            <Button 
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-lg"
              onClick={handleRegisterClick}
            >
              Essai gratuit
            </Button>
             {/* ✅ NOUVEAU : Lien Administration */}
  <Link 
    href="/admin/login" 
    className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
  >
    🛡️ Admin
  </Link>
          </div>
        </div>
      </header>
     

      {/* Hero Section */}
      <section className="py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100/20 to-pink-100/20 blur-3xl"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <Badge className="mb-8 bg-gradient-to-r from-rose-100 to-pink-100 text-rose-800 px-6 py-3 text-lg border-rose-200">
            <Sparkles className="w-5 h-5 mr-2" />💖 Créez votre Empire Digital en Quelques Minutes
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-800 bg-clip-text text-transparent">
              Transformez votre expertise
            </span>
            <br />
            <span className="text-gray-800">en machine à revenus</span>
            <br />
            <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent text-4xl md:text-5xl">
              automatisée
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            La plateforme <strong className="text-rose-600">tout-en-un</strong> qui permet aux entrepreneurs de créer,
            vendre et automatiser leurs produits numériques –
            <br className="hidden md:block" />
            <strong className="text-pink-600">sans compétences techniques ni budget initial</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-10 py-6 text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
              onClick={handleRegisterClick}
            >
              <Heart className="w-6 h-6 mr-3" />
              Démarrer gratuitement
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-rose-200 text-rose-700 hover:bg-gradient-to-r hover:from-rose-50 hover:to-pink-50 px-10 py-6 text-xl shadow-lg"
              onClick={handleDemoClick}
            >
              <Play className="w-6 h-6 mr-3" />
              Lire la démo (2 min)
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 mb-8">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Sécurisé SSL</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              <span>Certifié RGPD</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>Support 24h/7j</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <AnimatedCounter
                  end={stat.number}
                  suffix={stat.suffix}
                  prefix=""
                />
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-24 px-4 bg-gradient-to-b from-white to-rose-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-rose-100 text-rose-800 px-4 py-2">
              <Zap className="w-5 h-5 mr-2" />
              Fonctionnalités Premium
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tout ce dont vous avez besoin pour
              <br />
              <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                dominer votre marché
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Une suite complète d'outils professionnels conçue pour maximiser vos conversions et automatiser votre
              croissance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-rose-100 hover:border-rose-200 transition-all duration-500 hover:shadow-2xl transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className={`${feature.color} p-4 rounded-2xl shadow-lg`}>
                      <feature.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-gray-900 mb-3">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcases */}
      <section className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-7xl space-y-32">
          <FeatureShowcase
            title="Créez des pages qui convertissent"
            description="Notre éditeur révolutionnaire vous permet de créer des pages de vente professionnelles en quelques minutes. Avec plus de 50 templates optimisés et des éléments drag & drop, transformez vos visiteurs en clients."
            customContent={<EditorPreview />}
            features={[
              "Templates haute conversion testés par des experts",
              "Éditeur drag & drop sans code requis",
              "Optimisation mobile automatique",
              "A/B testing intégré pour maximiser les résultats",
            ]}
            onButtonClick={handleRegisterClick}
            buttonText="Essayer maintenant"
          />

          <FeatureShowcase
            title="Automatisez votre marketing"
            description="Créez des séquences email sophistiquées qui nurturent vos prospects et maximisent vos ventes. Segmentation intelligente, personnalisation avancée et analytics détaillés inclus."
            customContent={<EmailAutomationPreview />}
            features={[
              "Séquences email automatisées intelligentes",
              "Segmentation comportementale avancée",
              "Personnalisation dynamique du contenu",
              "Analytics et ROI en temps réel",
            ]}
            isReversed
            onButtonClick={handleRegisterClick}
            buttonText="Essayer maintenant"
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="temoignages" className="py-24 px-4 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-100 text-rose-800">
              <MessageCircle className="w-4 h-4 mr-2" />
              Témoignages clients
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Ils ont transformé leur business</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez comment nos clients ont multiplié leurs revenus grâce à notre plateforme
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="tarifs" className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-100 text-rose-800">
              <TrendingUp className="w-4 h-4 mr-2" />
              Tarification transparente
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Choisissez votre plan de croissance</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Commencez gratuitement, évoluez selon vos besoins. Aucun engagement, annulation à tout moment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-2 transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1 ${
                  plan.popular ? "border-rose-500 shadow-xl scale-105" : "border-rose-100 hover:border-rose-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Plus populaire
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      <span className="text-gray-600 ml-2">{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full py-3 ${
                      plan.popular
                        ? "bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white"
                        : "border border-rose-200 text-rose-700 hover:bg-rose-50"
                    }`}
                    variant={plan.popular ? "default" : "outline"}
                    onClick={handleRegisterClick}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-rose-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-rose-100 text-rose-800">Questions fréquentes</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Vous avez des questions ?</h2>
            <p className="text-xl text-gray-600">
              Nous avons les réponses ! Consultez notre FAQ ou contactez notre équipe.
            </p>
          </div>

          <FAQSection />
        </div>
      </section>

      

{/* Newsletter Section */}
<section className="py-20 px-4 bg-gradient-to-r from-rose-500 to-pink-600">
  <div className="container mx-auto max-w-4xl text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Restez informé des dernières nouveautés</h2>
    <p className="text-xl text-rose-100 mb-8 max-w-2xl mx-auto">
      Recevez nos conseils exclusifs, études de cas et nouvelles fonctionnalités directement dans votre boîte mail.
    </p>
    
    {/* ✅ REMPLACEZ cette section par le formulaire fonctionnel */}
    <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Votre adresse email"
        className="bg-white/90 border-0 text-gray-900 placeholder:text-gray-500 px-4 py-3 rounded"
      />
      <button
        type="submit"
        className="bg-white text-rose-600 hover:bg-gray-100 font-semibold rounded px-6 py-3 transition"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? "Abonnement..." : "S'abonner"}
      </button>
    </form>
    
    {/* Message de feedback */}
    {message && (
      <p className={`mt-3 text-center text-sm ${status === 'success' ? "text-green-200" : "text-pink-200"}`}>
        {message}
      </p>
    )}
  </div>
</section>



      {/* Final CTA Section */}
      <section className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-3xl p-12 border border-rose-100">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Prêt à transformer votre expertise
              <br />
              <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                en revenus récurrents ?
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Rejoignez plus de 15 000 entrepreneurs qui font déjà confiance à notre plateforme pour développer leur
              activité en ligne. Commencez gratuitement, aucune carte bancaire requise.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white px-12 py-6 text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                onClick={handleRegisterClick}
              >
                <Heart className="w-6 h-6 mr-3" />
                Commencer maintenant - Gratuit
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-rose-200 text-rose-700 hover:bg-rose-50 px-12 py-6 text-xl"
              >
                Planifier une démo personnalisée
              </Button>
            </div>
            <div className="flex justify-center items-center gap-8 mt-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Essai gratuit 14 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Aucun engagement</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600" />
                <span>Support inclus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Enhanced */}
       {/* Remplace tout l'ancien footer par ceci */}
      <Footer />
    </div>
  );
}