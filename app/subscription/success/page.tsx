import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export default function SubscriptionSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-purple-100 p-4">
            <Sparkles className="h-12 w-12 text-purple-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to Nano Banana Pro!
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Your subscription has been activated successfully. You now have access to all premium features!
        </p>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 mb-8">
          <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
            What's included:
          </h3>
          <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-1">
            <li>✓ 100 AI generations per month</li>
            <li>✓ Advanced editing tools</li>
            <li>✓ HD quality output</li>
            <li>✓ No watermarks</li>
            <li>✓ Priority processing</li>
          </ul>
        </div>

        <div className="space-y-4">
          <Button className="w-full" asChild>
            <Link href="/editor">
              Start Creating
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button variant="outline" className="w-full" asChild>
            <Link href="/account">
              Manage Subscription
            </Link>
          </Button>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
          A confirmation email has been sent to your registered email address.
        </p>
      </Card>
    </div>
  )
}