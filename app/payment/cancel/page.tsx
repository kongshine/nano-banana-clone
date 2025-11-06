import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { XCircle, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-red-100 p-4">
            <XCircle className="h-12 w-12 text-red-600" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Payment Cancelled
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Your payment has been cancelled. No charges were made to your account.
        </p>

        <div className="space-y-4">
          <Button className="w-full" asChild>
            <Link href="/pricing">
              Try Again
              <RefreshCw className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button variant="outline" className="w-full" asChild>
            <Link href="/">
              Return Home
            </Link>
          </Button>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
          If you encountered any issues during payment, please contact our support team.
        </p>
      </Card>
    </div>
  )
}