import { creemAPI } from '@/lib/creem'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { plan, productId, userId, email } = await request.json()

    console.log('🔧 Creating subscription checkout:', { plan, productId, userId, email })

    // Validate input
    if (!plan || !productId || !userId || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: plan, productId, userId, email' },
        { status: 400 }
      )
    }

    console.log('✅ Input validation passed')

    // Skip user authentication for testing
    console.log('⚠️ Skipping user authentication for testing')

      // Create subscription checkout session with Creem
    const checkoutResponse = await creemAPI.createSubscriptionCheckout({
      productId: productId,
      userId: userId,
      email: email,
      metadata: {
        plan_name: plan,
        plan: plan,
        user_id: userId,
      },
    })

    console.log('📞 Creem API response:', checkoutResponse)

    if (!checkoutResponse.success) {
      console.error('Creem subscription checkout failed:', checkoutResponse.error)
      return NextResponse.json(
        { error: 'Failed to create subscription checkout session' },
        { status: 500 }
      )
    }

    console.log('✅ Subscription checkout session created:', {
      sessionId: checkoutResponse.sessionId,
      checkoutUrl: checkoutResponse.checkoutUrl,
      plan: plan,
      userId: userId
    })

    return NextResponse.json({
      success: true,
      checkoutUrl: checkoutResponse.checkoutUrl,
      sessionId: checkoutResponse.sessionId,
    })

  } catch (error) {
    console.error('Subscription checkout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}