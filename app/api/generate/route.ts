import { NextRequest, NextResponse } from 'next/server'

interface SeeddreamRequest {
  model: string
  prompt: string
  image?: string
  sequential_image_generation?: "enabled" | "disabled"
  response_format?: "url" | "b64_json"
  size?: "2K" | "4K"
  stream?: boolean
  watermark?: boolean
}

interface SeeddreamResponse {
  data: Array<{
    url?: string
    b64_json?: string
    revised_prompt?: string
  }>
  created: number
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, image, responseFormat = "url", size = "2K", watermark = true } = body

    if (!prompt?.trim()) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const apiKey = process.env.ARK_API_KEY
    const modelId = process.env.ARK_MODEL_ID || 'ep-20251019074912-dv2b8'

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is not configured' },
        { status: 500 }
      )
    }

    const requestBody: SeeddreamRequest = {
      model: modelId,
      prompt: prompt.trim(),
      sequential_image_generation: "disabled",
      response_format: responseFormat,
      size: size,
      stream: false,
      watermark: watermark
    }

    if (image) {
      requestBody.image = image
    }

    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error:', response.status, errorText)
      return NextResponse.json(
        { error: `API request failed: ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json() as SeeddreamResponse
    return NextResponse.json(data)

  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}