"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, ArrowRight, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export default function PaymentDemoPage() {
  const searchParams = useSearchParams()
  const [webhookTriggered, setWebhookTriggered] = useState(false)
  const session = searchParams.get('session')
  const plan = searchParams.get('plan')

  useEffect(() => {
    if (session && plan && !webhookTriggered) {
      triggerMockWebhook()
    }
  }, [session, plan, webhookTriggered])

  const triggerMockWebhook = async () => {
    try {
      console.log('🚀 Triggering mock webhook...')

      const response = await fetch('/api/webhooks/creem/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          session: session,
          plan: plan,
          userId: 'test_user_123',
        }),
      })

      const data = await response.json()
      console.log('✅ Mock webhook response:', data)
      setWebhookTriggered(true)
    } catch (error) {
      console.error('❌ Mock webhook error:', error)
      setWebhookTriggered(true) // Still mark as triggered even if failed
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-green-100 p-4">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          🎉 Payment Successful!
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Your subscription has been activated successfully!
        </p>

        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-sm text-green-800 dark:text-green-200 mb-2">
            <strong>Plan:</strong> {plan?.charAt(0).toUpperCase() + plan?.slice(1)}
          </p>
          <p className="text-sm text-green-800 dark:text-green-200 mb-2">
            <strong>Session:</strong> {session?.substring(0, 20)}...
          </p>
          <p className="text-sm text-green-800 dark:text-green-200">
            <strong>Status:</strong> {webhookTriggered ? '✅ Webhook triggered' : '⏳ Triggering webhook...'}
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <Button
            className="w-full"
            onClick={triggerMockWebhook}
            disabled={webhookTriggered}
          >
            {webhookTriggered ? (
              '✅ Webhook Sent'
            ) : (
              <>
                <Zap className="mr-2 h-4 w-4" />
                Trigger Mock Webhook
              </>
            )}
          </Button>

          <Button className="w-full" variant="outline" asChild>
            <Link href="/pricing">
              Back to Pricing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button variant="outline" className="w-full" asChild>
            <Link href="/editor">
              Try the Editor
            </Link>
          </Button>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400">
          📝 Check the console for detailed webhook logs
        </div>
      </Card>
    </div>
  )
}