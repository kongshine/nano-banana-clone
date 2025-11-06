import { creemAPI } from '@/lib/creem'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('creem-signature')

    console.log('📥 Received Creem webhook:', {
      signature: signature?.substring(0, 20) + '...',
      bodyLength: body.length
    })

    if (!signature) {
      console.error('❌ Missing Creem signature header')
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    if (!creemAPI.verifyWebhookSignature(body, signature)) {
      console.error('❌ Invalid Creem webhook signature')
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    // Parse webhook event
    const event = creemAPI.parseWebhookEvent(body)
    if (!event) {
      console.error('❌ Failed to parse Creem webhook event')
      return NextResponse.json(
        { error: 'Invalid event data' },
        { status: 400 }
      )
    }

    console.log('✅ Webhook event received:', {
      type: event.type,
      id: event.id,
      timestamp: event.timestamp,
      data: event.data
    })

    // Handle different event types - just log them, no database operations
    switch (event.type) {
      case 'payment.completed':
        console.log('💰 Payment completed!', {
          paymentId: event.data?.payment_id,
          amount: event.data?.amount,
          plan: event.data?.metadata?.plan_name,
          userId: event.data?.metadata?.user_id
        })
        break

      case 'payment.failed':
        console.log('❌ Payment failed:', {
          paymentId: event.data?.payment_id,
          reason: event.data?.reason
        })
        break

      case 'subscription.created':
        console.log('📝 Subscription created:', {
          subscriptionId: event.data?.subscription_id,
          plan: event.data?.metadata?.plan_name
        })
        break

      case 'subscription.activated':
        console.log('🎉 Subscription activated!', {
          subscriptionId: event.data?.subscription_id,
          plan: event.data?.metadata?.plan_name,
          userId: event.data?.metadata?.user_id
        })
        break

      case 'subscription.cancelled':
        console.log('🛑 Subscription cancelled:', {
          subscriptionId: event.data?.subscription_id
        })
        break

      case 'subscription.updated':
        console.log('🔄 Subscription updated:', {
          subscriptionId: event.data?.subscription_id
        })
        break

      default:
        console.log(`ℹ️ Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({
      received: true,
      message: 'Webhook processed successfully'
    })

  } catch (error) {
    console.error('💥 Creem webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}