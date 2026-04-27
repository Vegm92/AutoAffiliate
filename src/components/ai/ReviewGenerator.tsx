import { useState } from 'react'
import { generateProductReview } from '../../lib/anthropic'
import { Loader2 } from 'lucide-react'

interface ReviewGeneratorProps {
  onReviewGenerated: (review: any) => void
}

const ReviewGenerator = ({ onReviewGenerated }: ReviewGeneratorProps) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateReview = async () => {
    setIsGenerating(true)
    setError(null)

    try {
      // Mock product data - in real app, this would come from props or API
      const mockProduct = {
        title: "Wireless Noise-Cancelling Headphones",
        description: "Premium wireless headphones with active noise cancellation and 30-hour battery life",
        price: 199.99,
        category: "Electronics",
        features: [
          "Active noise cancellation",
          "30-hour battery life",
          "Bluetooth 5.0",
          "Built-in microphone",
          "Foldable design"
        ],
        specifications: {
          "Battery Life": "30 hours",
          "Connectivity": "Bluetooth 5.0",
          "Weight": "250g",
          "Charging Time": "2 hours",
          "Frequency Response": "20Hz-20kHz"
        }
      }

      const review = await generateProductReview(mockProduct)
      onReviewGenerated(review)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate review')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Review Generator</h3>
      
      <p className="text-gray-600 text-sm mb-4">
        Generate an AI-powered product review using Anthropic Claude.
      </p>

      <button
        onClick={handleGenerateReview}
        disabled={isGenerating}
        className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
      >
        {isGenerating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
        {isGenerating ? 'Generating...' : 'Generate Review'}
      </button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500">
        <p>Note: Make sure to set your Anthropic API key in the .env file</p>
      </div>
    </div>
  )
}

export default ReviewGenerator