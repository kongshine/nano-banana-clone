"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, Loader2 } from "lucide-react"
import { ImageUpload } from "@/components/image-upload"
import { toast } from "sonner"

export function Editor() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt")
      return
    }

    setIsGenerating(true)
    setGeneratedImage(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          image: uploadedImage || undefined,
          responseFormat: "url",
          size: "2K",
          watermark: true
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || `HTTP ${response.status}`)
      }

      const data = await response.json()

      if (data.data && data.data.length > 0) {
        const imageUrl = data.data[0].url
        if (imageUrl) {
          setGeneratedImage(imageUrl)
          toast.success("Image generated successfully!")
        } else {
          toast.error("No image URL in response")
        }
      } else {
        toast.error("No image generated")
      }
    } catch (error) {
      console.error('Generation error:', error)
      toast.error(error instanceof Error ? error.message : "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="editor" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-5xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground md:text-4xl">Try The AI Editor</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Prompt Engine */}
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Prompt Engine</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

            <ImageUpload onImageUpload={setUploadedImage} />

            <div className="mt-6">
              <label className="text-sm font-medium text-foreground mb-2 block">Main Prompt</label>
              <Textarea
                placeholder="A futuristic city powered by nano technology, golden hour lighting, ultra detailed..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-32 resize-none"
              />
            </div>

            <Button
              className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Now
                </>
              )}
            </Button>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center">
                <Upload className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Output Gallery</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Your ultra-fast AI creations appear here instantly</p>

            <div className="aspect-square rounded-lg border-2 border-dashed border-border bg-muted/30 flex flex-col items-center justify-center relative">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center">
                  <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
                  <p className="text-sm font-medium text-foreground">Generating your image...</p>
                  <p className="text-xs text-muted-foreground mt-1">This may take a few moments</p>
                </div>
              ) : generatedImage ? (
                <img
                  src={generatedImage}
                  alt="Generated"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : uploadedImage ? (
                <img
                  src={uploadedImage || "/placeholder.svg"}
                  alt="Uploaded"
                  className="w-full h-full object-cover rounded-lg opacity-50"
                />
              ) : (
                <>
                  <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm font-medium text-foreground">Ready for instant generation</p>
                  <p className="text-xs text-muted-foreground mt-1">Enter your prompt and unleash the power</p>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}