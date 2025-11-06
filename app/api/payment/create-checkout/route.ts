import { createClient } from '@/lib/supabase/server'
import { creemAPI, CREEM_PLANS } from '@/lib/creem'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { plan, userId, email } = await request.json()

    // Validate input
    if (!plan || !userId || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: plan, userId, email' },
        { status: 400 }
      )
    }

    // Validate plan exists
    if (!CREEM_PLANS[plan as keyof typeof CREEM_PLANS]) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      )
    }

    const planConfig = CREEM_PLANS[plan as keyof typeof CREEM_PLANS]

    // Get user from Supabase to verify authentication
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user || user.id !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Create checkout session with Creem
    const checkoutResponse = await creemAPI.createCheckoutSession({
      amount: planConfig.price,
      currency: planConfig.currency,
      plan: plan,
      userId: userId,
      email: email,
      metadata: {
        plan_name: planConfig.name,
        user_id: userId,
      },
    })

    if (!checkoutResponse.success) {
      console.error('Creem checkout failed:', checkoutResponse.error)
      return NextResponse.json(
        { error: 'Failed to create checkout session' },
        { status: 500 }
      )
    }

    console.log('✅ Checkout session created:', {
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
    console.error('Payment checkout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}