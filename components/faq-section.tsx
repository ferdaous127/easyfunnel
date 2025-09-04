"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "Combien de temps faut-il pour créer ma première page ?",
    answer:
      "Avec notre éditeur intuitif, vous pouvez créer votre première page de vente en moins de 30 minutes. Nos templates pré-conçus vous permettent de démarrer rapidement.",
  },
  {
    question: "Puis-je personnaliser entièrement le design de ma page ?",
    answer:
      "Absolument ! Notre éditeur vous permet de personnaliser tous les éléments : couleurs, polices, mise en page, images, et bien plus encore. Vous gardez le contrôle total sur l'apparence.",
  },
  {
    question: "Comment fonctionne l'intégration avec Stripe ?",
    answer:
      "L'intégration Stripe est automatique et sécurisée. Connectez simplement votre compte Stripe et commencez à accepter les paiements immédiatement. Nous gérons toute la sécurité pour vous.",
  },
  {
    question: "Y a-t-il des frais de transaction ?",
    answer:
      "Nous ne prenons aucune commission sur vos ventes ! Vous ne payez que les frais Stripe standard (2,9% + 0,30€ par transaction). Gardez plus de vos revenus.",
  },
  {
    question: "Puis-je migrer mes données depuis une autre plateforme ?",
    answer:
      "Oui, nous proposons des outils d'import pour faciliter la migration depuis les principales plateformes. Notre équipe support peut vous accompagner dans ce processus.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {faqData.map((faq, index) => (
        <Card key={index} className="border-rose-100 hover:border-rose-200 transition-colors">
          <CardContent className="p-0">
            <button
              className="w-full p-6 text-left flex items-center justify-between hover:bg-rose-50 transition-colors"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
              {openIndex === index ? (
                <ChevronUp className="h-5 w-5 text-rose-600 flex-shrink-0" />
              ) : (
                <ChevronDown className="h-5 w-5 text-rose-600 flex-shrink-0" />
              )}
            </button>
            {openIndex === index && (
              <div className="px-6 pb-6">
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
