import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { session, plan, userId } = await request.json()

    console.log('🧪 Testing Creem webhook simulation:', {
      session,
      plan,
      userId,
      timestamp: new Date().toISOString()
    })

    // Simulate webhook event
    const mockEvent = {
      id: `evt_${Date.now()}`,
      type: 'payment.completed',
      data: {
        payment_id: session,
        status: 'completed',
        amount: plan === 'basic' ? 900 : plan === 'pro' ? 2900 : 0,
        currency: 'USD',
        metadata: {
          plan_name: plan.charAt(0).toUpperCase() + plan.slice(1),
          user_id: userId
        }
      },
      timestamp: Date.now()
    }

    console.log('💰 Mock payment completed event:', mockEvent)

    return NextResponse.json({
      success: true,
      message: 'Mock webhook processed successfully',
      event: mockEvent
    })

  } catch (error) {
    console.error('💥 Mock webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}