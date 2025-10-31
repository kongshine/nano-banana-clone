import { Card } from "@/components/ui/card"
import { Zap, ImageIcon, MessageSquare, Sparkles } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Generate and edit images in seconds with our optimized AI model",
  },
  {
    icon: ImageIcon,
    title: "Multi-Image Support",
    description: "Process multiple images at once with batch editing capabilities",
  },
  {
    icon: MessageSquare,
    title: "Natural Language",
    description: "Use simple text prompts to describe exactly what you want",
  },
  {
    icon: Sparkles,
    title: "Consistent Results",
    description: "Maintain character consistency and scene preservation across edits",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
