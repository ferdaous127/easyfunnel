import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

interface FeatureShowcaseProps {
  title: string
  description: string
  image?: string // Optionnel maintenant
  customContent?: React.ReactNode // AJOUT pour le contenu personnalisé
  features: string[]
  isReversed?: boolean
  onButtonClick?: () => void
  buttonText?: string
}

export function FeatureShowcase({ 
  title, 
  description, 
  image, 
  customContent, // AJOUT
  features, 
  isReversed = false,
  onButtonClick,
  buttonText = "En savoir plus"
}: FeatureShowcaseProps) {
  return (
    <div className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? "lg:grid-flow-col-dense" : ""}`}>
      {/* Section texte */}
      <div className={isReversed ? "lg:col-start-2" : ""}>
        <Badge className="mb-4 bg-rose-100 text-rose-800">Fonctionnalité</Badge>
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{title}</h3>
        <p className="text-lg text-gray-600 mb-6 leading-relaxed">{description}</p>

        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex gap-4">
          {/* Bouton principal avec gestionnaire d'événement */}
          {onButtonClick ? (
            <Button 
              className="bg-rose-600 hover:bg-rose-700 transform hover:scale-105 transition-all duration-300"
              onClick={onButtonClick}
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              {buttonText}
            </Button>
          ) : (
            <Button className="bg-rose-600 hover:bg-rose-700">
              Essayer maintenant
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          
          {/* Bouton secondaire - Démo */}
          <Button variant="outline" className="border-rose-200 text-rose-700 hover:bg-rose-50">
            <Play className="w-4 h-4 mr-2" />
            Voir la démo
          </Button>
        </div>
      </div>

      {/* Section visuelle */}
      <div className={isReversed ? "lg:col-start-1" : ""}>
        {customContent ? (
          /* Si du contenu personnalisé est fourni, l'utiliser */
          <div className="w-full">
            {customContent}
          </div>
        ) : (
          /* Sinon, utiliser l'image par défaut */
          <Card className="overflow-hidden border-rose-100 shadow-2xl">
            <CardContent className="p-0">
              <div className="bg-gradient-to-br from-rose-100 to-pink-100 p-8">
                <img
                  src={image || "/placeholder.svg"}
                  alt={title}
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}