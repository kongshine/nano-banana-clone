import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    content:
      "Nano Banana has completely transformed my workflow. The character consistency is unmatched, and I can iterate on ideas in minutes instead of hours.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    content:
      "The natural language interface makes it so easy to get exactly what I want. No more fighting with complex tools - just describe it and it happens.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    content:
      "We use Nano Banana for all our campaign visuals now. The quality is incredible and the speed means we can test multiple concepts quickly.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Photographer",
    content:
      "As a professional photographer, I was skeptical at first. But the scene preservation and lighting control are genuinely impressive. It's become an essential tool.",
    rating: 5,
  },
  {
    name: "Lisa Thompson",
    role: "Game Designer",
    content:
      "Perfect for concept art and character development. The multi-image support lets me create consistent character sheets in one go.",
    rating: 5,
  },
  {
    name: "Alex Morgan",
    role: "Social Media Manager",
    content:
      "The batch processing feature is a game-changer. I can create weeks of content in a single afternoon. Absolutely worth it.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground md:text-4xl">What Users Say</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Join thousands of creators who trust Nano Banana for their image editing needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground mb-4 leading-relaxed">"{testimonial.content}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
