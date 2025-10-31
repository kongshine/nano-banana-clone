interface SeedreamRequest {
  model: string
  prompt: string
  image?: string
  sequential_image_generation?: "enabled" | "disabled"
  response_format?: "url" | "b64_json"
  size?: "2K" | "4K"
  stream?: boolean
  watermark?: boolean
}

interface SeedreamResponse {
  data: Array<{
    url?: string
    b64_json?: string
    revised_prompt?: string
  }>
  created: number
}

export class SeedreamAPI {
  private apiKey: string
  private baseUrl = 'https://ark.cn-beijing.volces.com/api/v3/images/generations'

  constructor() {
    this.apiKey = process.env.ARK_API_KEY || ''
    if (!this.apiKey) {
      throw new Error('ARK_API_KEY is not set')
    }
  }

  async generateImage(params: {
    prompt: string
    image?: string
    responseFormat?: 'url' | 'b64_json'
    size?: '2K' | '4K'
    watermark?: boolean
  }): Promise<SeeddreamResponse> {
    const modelId = process.env.ARK_MODEL_ID || 'ep-20251019074912-dv2b8'

    const requestBody: SeedreamRequest = {
      model: modelId,
      prompt: params.prompt,
      sequential_image_generation: "disabled",
      response_format: params.responseFormat || "url",
      size: params.size || "2K",
      stream: false,
      watermark: params.watermark !== false
    }

    if (params.image) {
      requestBody.image = params.image
    }

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(requestBody)
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`API request failed: ${response.status} - ${errorText}`)
      }

      return await response.json() as SeeddreamResponse
    } catch (error) {
      console.error('Seedream API Error:', error)
      throw error
    }
  }
}

export const seedreamAPI = new SeedreamAPI()