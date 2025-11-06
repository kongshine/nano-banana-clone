"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, XCircle, Loader2, AlertCircle } from "lucide-react"

interface TestResult {
  success: boolean
  message: string
  data?: any
  error?: string
}

export default function CreemTestPage() {
  const [testResult, setTestResult] = useState<TestResult | null>(null)
  const [loading, setLoading] = useState(false)

  const testCreemAPI = async () => {
    setLoading(true)
    setTestResult(null)

    try {
      const response = await fetch('/api/creem/test')
      const data = await response.json()
      setTestResult(data)
    } catch (error) {
      setTestResult({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    testCreemAPI()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Creem API Connection Test
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Testing real Creem payment API integration
            </p>
          </div>

          {loading && (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin mr-3" />
              <span className="text-gray-600 dark:text-gray-400">Testing Creem API...</span>
            </div>
          )}

          {testResult && (
            <div className="space-y-6">
              <div className={`p-6 rounded-lg border ${
                testResult.success
                  ? "border-green-200 bg-green-50 dark:bg-green-900/20"
                  : "border-red-200 bg-red-50 dark:bg-red-900/20"
              }`}>
                <div className="flex items-center mb-4">
                  {testResult.success ? (
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 mr-3" />
                  )}
                  <h3 className={`text-lg font-semibold ${
                    testResult.success ? "text-green-900 dark:text-green-100" : "text-red-900 dark:text-red-100"
                  }`}>
                    {testResult.success ? "✅ API Connection Successful" : "❌ API Connection Failed"}
                  </h3>
                </div>
                <p className={`text-sm ${
                  testResult.success ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"
                }`}>
                  {testResult.success ? testResult.message : testResult.error}
                </p>

                {testResult.data && (
                  <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border">
                    <h4 className="font-semibold mb-2">API Response Details:</h4>
                    <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-auto">
                      {JSON.stringify(testResult.data, null, 2)}
                    </pre>
                  </div>
                )}

                {testResult.error && (
                  <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded border">
                    <h4 className="font-semibold mb-2">Error Details:</h4>
                    <pre className="text-xs text-red-600 dark:text-red-400 overflow-auto">
                      {testResult.error}
                    </pre>
                  </div>
                )}
              </div>

              {!testResult.success && (
                <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-lg">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="h-6 w-6 text-yellow-600 mr-3" />
                    <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100">
                      🔧 Troubleshooting Steps
                    </h3>
                  </div>
                  <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-2 list-disc list-inside ml-4">
                    <li>Check that CREEM_API_KEY is correctly set in .env.local</li>
                    <li>Verify the API key is active and has proper permissions</li>
                    <li>Ensure CREEM_API_BASE_URL is set to the correct Creem API endpoint</li>
                    <li>Check if your network allows connections to Creem's servers</li>
                  </ul>
                </div>
              )}

              <div className="flex justify-center">
                <Button onClick={testCreemAPI} disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Testing...
                    </>
                  ) : (
                    'Test Again'
                  )}
                </Button>
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <h4 className="font-semibold mb-2">Environment Variables:</h4>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1 font-mono">
              <div>CREEM_API_KEY: {process.env.CREEM_API_KEY ? '✅ Configured' : '❌ Missing'}</div>
              <div>CREEM_WEBHOOK_SECRET: {process.env.CREEM_WEBHOOK_SECRET ? '✅ Configured' : '❌ Missing'}</div>
              <div>CREEM_API_BASE_URL: {process.env.CREEM_API_BASE_URL}</div>
              <div>NEXT_PUBLIC_BASE_URL: {process.env.NEXT_PUBLIC_BASE_URL}</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}