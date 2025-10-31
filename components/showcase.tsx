import { Card } from "@/components/ui/card"

const examples = [
  {
    title: "Character Consistency",
    description: "Maintain the same character across multiple scenes and styles",
    image: "/ai-generated-character-in-different-poses.jpg",
  },
  {
    title: "Scene Transformation",
    description: "Transform environments while preserving key elements",
    image: "/same-scene-in-different-weather-conditions.jpg",
  },
  {
    title: "Style Transfer",
    description: "Apply artistic styles while maintaining composition",
    image: "/photo-transformed-into-different-art-styles.jpg",
  },
  {
    title: "Object Editing",
    description: "Add, remove, or modify objects with natural integration",
    image: "/object-replacement-in-photo.jpg",
  },
  {
    title: "Lighting Control",
    description: "Adjust lighting and atmosphere with text prompts",
    image: "/same-scene-with-different-lighting.jpg",
  },
  {
    title: "Detail Enhancement",
    description: "Enhance details and quality while preserving authenticity",
    image: "/photo-quality-enhancement-comparison.jpg",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="py-20 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground md:text-4xl">Showcase Gallery</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Explore the possibilities with Nano Banana. From character consistency to scene transformation, see what our
            AI can do.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {examples.map((example, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={example.image || "/placeholder.svg"}
                  alt={example.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2 text-foreground">{example.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{example.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
