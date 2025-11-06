import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function PaymentSuccessPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to demo page after 2 seconds
    const timer = setTimeout(() => {
      router.push('/payment/demo')
    }, 2000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Processing Payment...
        </h1>
        <p className="text-gray-600">
          Redirecting to confirmation page...
        </p>
      </div>
    </div>
  )
}