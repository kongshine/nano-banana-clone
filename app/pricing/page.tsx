"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Star, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/components/auth/auth-provider"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

const pricingPlans = [
  {
    name: "Basic",
    price: "9",
    period: "month",
    description: "For individuals getting started with AI editing",
    features: [
      "100 AI generations per month",
      "Basic image editing tools",
      "Standard resolution output",
      "Email support",
      "Single image processing",
      "Basic filters and adjustments",
    ],
    notIncluded: [
      "No watermarks",
      "Priority processing",
      "Commercial use license",
      "API access",
    ],
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "29",
    period: "month",
    description: "For professionals and teams requiring advanced features",
    features: [
      "500 AI generations per month",
      "Advanced editing tools",
      "High resolution output",
      "No watermarks",
      "Priority processing",
      "Commercial use license",
      "Batch processing",
      "Custom filters",
      "Priority support",
    ],
    notIncluded: [
      "API access",
      "Custom training",
      "White label option",
    ],
    buttonText: "Get Started",
    buttonVariant: "default" as const,
    popular: true,
    badge: "MOST POPULAR",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large teams with custom requirements",
    features: [
      "Unlimited AI generations",
      "All advanced features",
      "Ultra HD resolution",
      "No watermarks",
      "Instant processing",
      "Full commercial license",
      "API access",
      "Custom model training",
      "Dedicated support",
      "White label option",
      "Custom integrations",
    ],
    notIncluded: [],
    buttonText: "Contact Sales",
    buttonVariant: "outline" as const,
    popular: false,
  },
]

const faqs = [
  {
    question: "How do AI generations work?",
    answer: "Each time you use our AI to transform or enhance an image, it counts as one generation. You can track your usage in your account dashboard.",
  },
  {
    question: "What image formats are supported?",
    answer: "We support all major image formats including JPG, PNG, WebP, and GIF. Images can be up to 10MB in size.",
  },
  {
    question: "Can I use generated images commercially?",
    answer: "Creator and Professional plans include full commercial licenses. You can use AI-generated images for social media, websites, marketing materials, and more.",
  },
  {
    question: "What if I run out of generations?",
    answer: "You can purchase additional generation credits or upgrade your plan at any time. Unused credits roll over to the next month.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Creator and Professional plans come with a 7-day free trial. No credit card required to start your trial.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely! You can cancel your subscription anytime and continue using your remaining generations until the end of your billing period.",
  },
  {
    question: "How does batch processing work?",
    answer: "Creator plan allows batch upload of up to 5 images, while Professional plan supports up to 20 images processed simultaneously.",
  },
]

export default function PricingPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [processingPlan, setProcessingPlan] = useState<string | null>(null)
  const [creemProducts, setCreemProducts] = useState<any[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)

  // Use hardcoded Creem products for testing since API calls are failing
  useEffect(() => {
    // Hardcoded products from your Creem account
    const hardcodedProducts = [
      {
        id: "prod_Jv3acmYGMu96SAHX8q8mi",
        name: "Basic Plan",
        description: "test for nanobanana",
        price: 900,
        currency: "USD",
        billing_type: "onetime",
        billing_period: "once",
        status: "active"
      },
      {
        id: "prod_3L9tsfobPhvTRrAA1Qqr0L",
        name: "Pro Plan",
        description: "pro testdd",
        price: 2900,
        currency: "USD",
        billing_type: "onetime",
        billing_period: "once",
        status: "active"
      }
    ]

    console.log('📦 Using hardcoded Creem products:', hardcodedProducts)
    setCreemProducts(hardcodedProducts)
    setLoadingProducts(false)
  }, [])

  // Find product by plan name from Creem products
  const findProductId = (planName: string): string | null => {
    console.log(`🔍 Looking for product for plan: "${planName}"`)
    console.log(`📦 Available products:`, creemProducts.map(p => ({ id: p.id, name: p.name })))

    // Try multiple matching strategies
    const product = creemProducts.find(p => {
      const productName = p.name?.toLowerCase() || ''
      const plan = planName.toLowerCase()

      // Direct match: "Basic Plan" matches "basic"
      if (productName.includes(plan)) {
        console.log(`✅ Found direct match: ${productName} contains ${plan}`)
        return true
      }

      // Exact match
      if (productName === `${plan} plan`) {
        console.log(`✅ Found exact match: ${productName} === ${plan} plan`)
        return true
      }

      // Partial match
      if (productName === plan) {
        console.log(`✅ Found partial match: ${productName} === ${plan}`)
        return true
      }

      return false
    })

    const result = product?.id || null
    console.log(`🎯 Result: ${result}`)
    return result
  }

  const handleSubscription = async (plan: string) => {
    console.log(`🎯 Button clicked for plan: ${plan}`)
    console.log(`👤 User:`, user)
    console.log(`📦 Available products:`, creemProducts)

    // For testing: create a mock user if no user is logged in
    const mockUser = {
      id: "test-user-123",
      email: "test@example.com"
    }

    const currentUser = user || mockUser
    if (!user) {
      console.log("⚠️ Using mock user for testing")
      toast.info("Testing mode: Using mock user")
    }

    if (plan === "enterprise") {
      console.log("📧 Opening email client for enterprise plan")
      window.location.href = "mailto:sales@nanobanana.ai"
      return
    }

    setProcessingPlan(plan)

    // Find the corresponding Creem product
    const productId = findProductId(plan)
    console.log(`🔍 Found product ID: ${productId} for plan: ${plan}`)

    if (!productId) {
      console.error(`❌ Product "${plan}" not found`)
      toast.error(`Product "${plan}" not found. Please contact support.`)
      setProcessingPlan(null)
      return
    }

    console.log(`🛒 Creating checkout for plan: ${plan}, product: ${productId}`)

    try {
      const response = await fetch("/api/subscription/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan: plan,
          productId: productId, // Send actual product ID
          userId: currentUser.id,
          email: currentUser.email || "",
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session")
      }

      if (data.success && data.checkoutUrl) {
        window.location.href = data.checkoutUrl
      } else {
        throw new Error("Invalid response from payment server")
      }

    } catch (error) {
      console.error("Payment error:", error)
      toast.error(error instanceof Error ? error.message : "Payment failed")
    } finally {
      setProcessingPlan(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-950 dark:via-orange-950/10 dark:to-amber-950/10">
      {/* Header */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
          Choose Your Plan
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Select the perfect plan for your AI image editing needs. Start with Basic and upgrade as you grow.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 ${
                plan.popular
                  ? "border-2 border-orange-500 shadow-xl scale-105 bg-white dark:bg-gray-800"
                  : "border-gray-200 bg-white dark:bg-gray-800"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="w-4 h-4 fill-current" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{plan.name}</h3>
                <div className="mb-4">
                  {plan.price === "Custom" ? (
                    <span className="text-4xl font-bold text-orange-600">Custom</span>
                  ) : (
                    <>
                      <span className="text-5xl font-bold text-gray-900 dark:text-white">${plan.price}</span>
                      {plan.period && (
                        <span className="text-gray-600 dark:text-gray-400 text-lg">/{plan.period}</span>
                      )}
                    </>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-base">{plan.description}</p>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3 opacity-40">
                    <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0 mt-0.5" />
                    <span className="text-gray-500 dark:text-gray-500 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                variant={plan.buttonVariant}
                className={`w-full py-3 text-base font-semibold ${
                  plan.popular
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : plan.name === "Enterprise"
                    ? "bg-gray-900 hover:bg-gray-800 text-white"
                    : "border-2 border-gray-300 hover:border-gray-400 text-gray-900 hover:bg-gray-50"
                }`}
                onClick={() => handleSubscription(plan.name.toLowerCase())}
                disabled={processingPlan === plan.name.toLowerCase()}
              >
                {processingPlan === plan.name.toLowerCase() ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  plan.buttonText
                )}
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white dark:bg-gray-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              Have questions about our pricing plans? Find answers to common inquiries below.
            </p>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="p-6 border border-gray-200 dark:border-gray-700">
                  <h3 className="font-semibold text-lg mb-3 text-gray-900 dark:text-white">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Ready to transform your images with AI?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of creators and professionals using Nano Banana for AI-powered image editing
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8" asChild>
              <Link href="/editor">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 font-semibold px-8" asChild>
              <Link href="/editor">View Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

