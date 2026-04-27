export interface AffiliateProgram {
  id: string
  name: string
  network: string
  category: string
  commissionRate: number
  commissionType: 'percentage' | 'fixed' | 'tiered'
  cookieDuration: number // in days
  minimumPayout: number
  paymentFrequency: string
  averageOrderValue?: number
  conversionRate?: number
  rating: number // 1-5
  description: string
  website: string
  signupUrl: string
  trackingQuality: number // 1-5
  supportQuality: number // 1-5
  reliability: number // 1-5
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface AffiliateNetwork {
  id: string
  name: string
  website: string
  signupUrl: string
  minimumPayout: number
  paymentFrequency: string
  cookieDuration: number
  commissionRange: string
  rating: number
  description: string
  categories: string[]
  merchantsCount: number
}

export interface AffiliateDiscoveryResult {
  program: AffiliateProgram
  source: string
  confidence: number
  discoveredAt: Date
  verificationStatus: 'pending' | 'verified' | 'rejected'
  rejectionReason?: string
}

export interface AffiliateEvaluationCriteria {
  minCommissionRate: number
  minCookieDuration: number
  maxMinimumPayout: number
  requiredCategories: string[]
  excludedCategories: string[]
  minRating: number
  minTrackingQuality: number
  minSupportQuality: number
  minReliability: number
}

export interface AffiliatePerformanceMetrics {
  programId: string
  clicks: number
  conversions: number
  conversionRate: number
  revenue: number
  earningsPerClick: number
  averageCommission: number
  lastConversionDate?: Date
  performanceScore: number
}

export interface AffiliateProgramSearchFilters {
  categories?: string[]
  minCommission?: number
  minCookieDuration?: number
  maxMinimumPayout?: number
  networks?: string[]
  rating?: number
  sortBy?: 'commission' | 'rating' | 'cookieDuration' | 'popularity'
  sortOrder?: 'asc' | 'desc'
}