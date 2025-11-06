// Creem Payment Integration
// This file handles all Creem payment-related functionality

export interface CreemPaymentRequest {
  amount: number
  currency: string
  plan: string
  userId: string
  email: string
  metadata?: Record<string, any>
}

export interface CreemSubscriptionRequest {
  productId: string
  userId: string
  email: string
  requestId?: string
  discountCode?: string
  metadata?: Record<string, any>
}

export interface CreemCheckoutResponse {
  checkoutUrl: string
  sessionId: string
  success: boolean
  error?: string
}

export interface CreemWebhookEvent {
  id: string
  type: string
  data: {
    payment_id?: string
    subscription_id?: string
    status: string
    amount?: number
    currency?: string
    metadata?: Record<string, any>
  }
  timestamp: number
}

class CreemAPI {
  private apiKey: string
  private baseUrl: string

  constructor() {
    this.apiKey = process.env.CREEM_API_KEY || ''
    this.baseUrl = process.env.CREEM_API_BASE_URL || 'https://api.creem.io/v1'

    if (!this.apiKey) {
      console.warn('Creem API key not configured')
    }
  }

  /**
   * Create a one-time payment checkout session
   */
  async createCheckoutSession(request: CreemPaymentRequest): Promise<CreemCheckoutResponse> {
    try {
      console.log('💰 Creating Creem checkout session:', {
        amount: request.amount,
        currency: request.currency,
        plan: request.plan,
        userId: request.userId,
        email: request.email,
      })

      const response = await fetch(`${this.baseUrl}/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          amount: request.amount,
          currency: request.currency,
          redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`,
          cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment/cancel`,
          metadata: {
            plan: request.plan,
            userId: request.userId,
            ...request.metadata,
          },
          customer: {
            email: request.email,
          },
        }),
      })

      console.log('📡 Creem API response status:', response.status)
      console.log('📡 Creem API response headers:', Object.fromEntries(response.headers.entries()))

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Creem API error response:', errorText)
        throw new Error(`Creem API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('✅ Creem checkout session created:', data)

      return {
        checkoutUrl: data.checkoutUrl || data.checkout_url || data.redirect_url,
        sessionId: data.sessionId || data.session_id,
        success: true,
      }
    } catch (error) {
      console.error('💥 Error creating Creem checkout session:', error)
      return {
        checkoutUrl: '',
        sessionId: '',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  }

  /**
   * Create a subscription checkout session using new Creem API
   */
  async createSubscriptionCheckout(request: CreemSubscriptionRequest): Promise<CreemCheckoutResponse> {
    try {
      // Generate a unique request ID if not provided
      const requestId = request.requestId || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      console.log('🔗 Creating Creem checkout session:', {
        productId: request.productId,
        userId: request.userId,
        email: request.email,
        requestId: requestId,
      })

      const response = await fetch(`${this.baseUrl}/checkouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
        },
        body: JSON.stringify({
          request_id: requestId,
          product_id: request.productId,
          units: 1,
          discount_code: request.discountCode || undefined,
          customer: {
            email: request.email,
          },
          custom_field: [
            {
              type: 'text',
              key: 'userid',
              label: 'User ID',
              optional: false,
              text: {
                max_length: 100,
                min_length: 1
              }
            }
          ],
          metadata: {
            user_id: request.userId,
            ...request.metadata,
          },
        }),
      })

      console.log('📡 Creem checkout API response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Creem checkout API error response:', errorText)
        throw new Error(`Creem API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('✅ Creem checkout session created:', data)

      return {
        checkoutUrl: data.checkout_url || data.url,
        sessionId: data.checkout_id || data.id,
        success: true,
      }
    } catch (error) {
      console.error('💥 Error creating Creem checkout session:', error)
      return {
        checkoutUrl: '',
        sessionId: '',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  }

  /**
   * Verify webhook signature
   */
  verifyWebhookSignature(payload: string, signature: string): boolean {
    const secret = process.env.CREEM_WEBHOOK_SECRET
    if (!secret) {
      console.warn('Creem webhook secret not configured')
      return false
    }

    // This is a simplified version - you should use proper crypto library
    // to verify the signature based on Creem's documentation
    try {
      const crypto = require('crypto')
      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex')

      return signature === expectedSignature
    } catch (error) {
      console.error('Error verifying webhook signature:', error)
      return false
    }
  }

  /**
   * Parse webhook event
   */
  parseWebhookEvent(payload: string): CreemWebhookEvent | null {
    try {
      return JSON.parse(payload) as CreemWebhookEvent
    } catch (error) {
      console.error('Error parsing webhook event:', error)
      return null
    }
  }

  /**
   * Cancel a subscription
   */
  async cancelSubscription(subscriptionId: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/subscriptions/${subscriptionId}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      return response.ok
    } catch (error) {
      console.error('Error canceling subscription:', error)
      return false
    }
  }

  /**
   * Get subscription status
   */
  async getSubscriptionStatus(subscriptionId: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/subscriptions/${subscriptionId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error(`Creem API error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('Error getting subscription status:', error)
      return null
    }
  }
}

// Export singleton instance
export const creemAPI = new CreemAPI()

// Plan configurations
export const CREEM_PLANS = {
  basic: {
    id: 'plan_basic_monthly',
    name: 'Basic',
    price: 900, // Price in cents ($9.00)
    currency: 'USD',
    interval: 'month',
  },
  pro: {
    id: 'plan_pro_monthly',
    name: 'Pro',
    price: 2900, // Price in cents ($29.00)
    currency: 'USD',
    interval: 'month',
  },
  enterprise: {
    id: 'plan_enterprise_custom',
    name: 'Enterprise',
    price: 0, // Custom pricing
    currency: 'USD',
    interval: 'month',
  },
}