import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    console.log('📦 Fetching Creem products...')

    // Check if API key is configured
    if (!process.env.CREEM_API_KEY) {
      return NextResponse.json({
        success: false,
        error: 'CREEM_API_KEY not configured',
        details: 'Please add CREEM_API_KEY to your .env.local file'
      }, { status: 500 })
    }

    console.log('🔑 API Key:', process.env.CREEM_API_KEY.substring(0, 20) + '...')
    console.log('🌐 API Base URL:', process.env.CREEM_API_BASE_URL)

    // Fetch products from Creem API
    const response = await fetch(`${process.env.CREEM_API_BASE_URL}/products/search`, {
      method: 'GET',
      headers: {
        'x-api-key': process.env.CREEM_API_KEY,
        'Content-Type': 'application/json',
      },
    })

    console.log('📡 Products API response status:', response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Failed to fetch Creem products:', errorText)

      return NextResponse.json({
        success: false,
        error: 'Failed to fetch products from Creem',
        details: {
          status: response.status,
          statusText: response.statusText,
          response: errorText
        }
      }, { status: response.status })
    }

    const data = await response.json()
    console.log('✅ Successfully fetched Creem products:', {
      count: data.items?.length || 0,
      products: data.items?.map((p: any) => ({ id: p.id, name: p.name, price: p.price }))
    })

    return NextResponse.json({
      success: true,
      products: data.items || [],
      message: `Successfully fetched ${data.items?.length || 0} products`
    })

  } catch (error) {
    console.error('💥 Error fetching Creem products:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch products',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}