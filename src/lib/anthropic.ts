import { Anthropic } from '@anthropic-ai/sdk'

// Initialize Anthropic client
export const anthropic = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
})

// Types for review generation
export interface ProductData {
  title: string
  description: string
  price: number
  category: string
  features: string[]
  specifications: Record<string, string>
}

export interface GeneratedReview {
  title: string
  summary: string
  rating: number
  pros: string[]
  cons: string[]
  verdict: string
  keyFeatures: string[]
}

// Function to generate product review using Anthropic
export async function generateProductReview(product: ProductData): Promise<GeneratedReview> {
  try {
    const prompt = `
You are an expert product reviewer. Generate a comprehensive, unbiased review for the following product:

Product: ${product.title}
Category: ${product.category}
Price: $${product.price}
Description: ${product.description}

Features:
${product.features.map(f => `- ${f}`).join('\n')}

Specifications:
${Object.entries(product.specifications).map(([k, v]) => `- ${k}: ${v}`).join('\n')}

Please provide:
1. A compelling review title
2. A comprehensive summary (2-3 paragraphs)
3. A rating from 1-5 (with 0.5 increments)
4. 3-5 pros
5. 2-3 cons (be honest but constructive)
6. A final verdict/recommendation
7. 3-5 key features to highlight

Format the response as JSON with the following structure:
{
  "title": "string",
  "summary": "string",
  "rating": number,
  "pros": string[],
  "cons": string[],
  "verdict": "string",
  "keyFeatures": string[]
}
`

    const response = await anthropic.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 2000,
      temperature: 0.7,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    // Extract and parse the JSON response
    const content = response.content[0]
    if (content.type === 'text') {
      const jsonMatch = content.text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]) as GeneratedReview
      }
    }

    throw new Error('Failed to parse AI response')
  } catch (error) {
    console.error('Error generating review:', error)
    throw new Error('Failed to generate product review')
  }
}

// Function to generate multiple reviews for comparison
export async function generateComparativeReview(products: ProductData[]): Promise<string> {
  try {
    const prompt = `
Compare the following products and provide a comprehensive comparison review:

${products.map((product, index) => `
Product ${index + 1}:
- Name: ${product.title}
- Category: ${product.category}
- Price: $${product.price}
- Key Features: ${product.features.slice(0, 3).join(', ')}
`).join('\n')}

Please provide a detailed comparison including:
1. Overall comparison summary
2. Strengths and weaknesses of each product
3. Best use cases for each product
4. Price-to-value analysis
5. Final recommendations based on different user needs

Format the response in clear, structured markdown.
`

    const response = await anthropic.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 3000,
      temperature: 0.7,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    const content = response.content[0]
    if (content.type === 'text') {
      return content.text
    }

    throw new Error('Failed to generate comparative review')
  } catch (error) {
    console.error('Error generating comparative review:', error)
    throw new Error('Failed to generate comparative review')
  }
}