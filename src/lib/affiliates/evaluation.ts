import { AffiliateProgram, AffiliateEvaluationCriteria, AffiliatePerformanceMetrics } from '../../types/affiliate'

export class AffiliateEvaluationService {
  // Evaluate a single affiliate program
  evaluateProgram(program: AffiliateProgram, criteria: AffiliateEvaluationCriteria): {
    score: number
    passes: boolean
    reasons: string[]
  } {
    const evaluation = {
      score: 0,
      passes: true,
      reasons: [] as string[]
    }

    // Commission rate evaluation (30% weight)
    const commissionScore = this.evaluateCommissionRate(program.commissionRate, criteria.minCommissionRate)
    evaluation.score += commissionScore * 0.3
    if (commissionScore < 0.6) {
      evaluation.passes = false
      evaluation.reasons.push('Commission rate below minimum threshold')
    }

    // Cookie duration evaluation (20% weight)
    const cookieScore = this.evaluateCookieDuration(program.cookieDuration, criteria.minCookieDuration)
    evaluation.score += cookieScore * 0.2
    if (cookieScore < 0.6) {
      evaluation.passes = false
      evaluation.reasons.push('Cookie duration below minimum threshold')
    }

    // Minimum payout evaluation (10% weight)
    const payoutScore = this.evaluateMinimumPayout(program.minimumPayout, criteria.maxMinimumPayout)
    evaluation.score += payoutScore * 0.1
    if (payoutScore < 0.6) {
      evaluation.reasons.push('Minimum payout higher than desired')
    }

    // Rating evaluation (15% weight)
    const ratingScore = this.evaluateRating(program.rating, criteria.minRating)
    evaluation.score += ratingScore * 0.15
    if (ratingScore < 0.6) {
      evaluation.passes = false
      evaluation.reasons.push('Rating below minimum threshold')
    }

    // Tracking quality evaluation (10% weight)
    const trackingScore = this.evaluateTrackingQuality(program.trackingQuality, criteria.minTrackingQuality)
    evaluation.score += trackingScore * 0.1
    if (trackingScore < 0.6) {
      evaluation.reasons.push('Tracking quality below minimum threshold')
    }

    // Support quality evaluation (10% weight)
    const supportScore = this.evaluateSupportQuality(program.supportQuality, criteria.minSupportQuality)
    evaluation.score += supportScore * 0.1
    if (supportScore < 0.6) {
      evaluation.reasons.push('Support quality below minimum threshold')
    }

    // Reliability evaluation (5% weight)
    const reliabilityScore = this.evaluateReliability(program.reliability, criteria.minReliability)
    evaluation.score += reliabilityScore * 0.05
    if (reliabilityScore < 0.6) {
      evaluation.reasons.push('Reliability below minimum threshold')
    }

    // Category check
    if (!criteria.requiredCategories.includes(program.category)) {
      evaluation.passes = false
      evaluation.reasons.push('Category not in required list')
    }

    if (criteria.excludedCategories.includes(program.category)) {
      evaluation.passes = false
      evaluation.reasons.push('Category in excluded list')
    }

    return evaluation
  }

  // Score commission rate (0-1)
  private evaluateCommissionRate(rate: number, minRate: number): number {
    if (rate >= minRate * 2) return 1.0 // 200%+ of minimum
    if (rate >= minRate * 1.5) return 0.9 // 150%+ of minimum
    if (rate >= minRate * 1.2) return 0.8 // 120%+ of minimum
    if (rate >= minRate) return 0.7 // Meets minimum
    if (rate >= minRate * 0.8) return 0.5 // 80% of minimum
    if (rate >= minRate * 0.6) return 0.3 // 60% of minimum
    return 0.1 // Below 60% of minimum
  }

  // Score cookie duration (0-1)
  private evaluateCookieDuration(duration: number, minDuration: number): number {
    if (duration >= minDuration * 3) return 1.0 // 3x minimum
    if (duration >= minDuration * 2) return 0.9 // 2x minimum
    if (duration >= minDuration * 1.5) return 0.8 // 1.5x minimum
    if (duration >= minDuration) return 0.7 // Meets minimum
    if (duration >= minDuration * 0.8) return 0.5 // 80% of minimum
    if (duration >= minDuration * 0.6) return 0.3 // 60% of minimum
    return 0.1 // Below 60% of minimum
  }

  // Score minimum payout (0-1) - lower is better
  private evaluateMinimumPayout(payout: number, maxPayout: number): number {
    if (payout <= maxPayout * 0.5) return 1.0 // 50% of maximum or less
    if (payout <= maxPayout * 0.7) return 0.8 // 70% of maximum or less
    if (payout <= maxPayout) return 0.6 // Meets maximum
    if (payout <= maxPayout * 1.2) return 0.4 // 20% over maximum
    if (payout <= maxPayout * 1.5) return 0.2 // 50% over maximum
    return 0.1 // More than 50% over maximum
  }

  // Score rating (0-1)
  private evaluateRating(rating: number, minRating: number): number {
    const normalizedRating = (rating - minRating) / (5 - minRating)
    return Math.max(0, Math.min(1, normalizedRating))
  }

  // Score tracking quality (0-1)
  private evaluateTrackingQuality(quality: number, minQuality: number): number {
    const normalizedQuality = (quality - minQuality) / (5 - minQuality)
    return Math.max(0, Math.min(1, normalizedQuality))
  }

  // Score support quality (0-1)
  private evaluateSupportQuality(quality: number, minQuality: number): number {
    const normalizedQuality = (quality - minQuality) / (5 - minQuality)
    return Math.max(0, Math.min(1, normalizedQuality))
  }

  // Score reliability (0-1)
  private evaluateReliability(reliability: number, minReliability: number): number {
    const normalizedReliability = (reliability - minReliability) / (5 - minReliability)
    return Math.max(0, Math.min(1, normalizedReliability))
  }

  // Rank programs by overall score
  rankPrograms(programs: AffiliateProgram[], criteria: AffiliateEvaluationCriteria): {
    program: AffiliateProgram
    score: number
    evaluation: ReturnType<typeof this.evaluateProgram>
  }[] {
    return programs
      .map(program => ({
        program,
        evaluation: this.evaluateProgram(program, criteria),
        score: this.evaluateProgram(program, criteria).score
      }))
      .sort((a, b) => b.score - a.score)
  }

  // Calculate potential earnings score
  calculateEarningsPotential(program: AffiliateProgram, estimatedTraffic: number): number {
    // Simple estimation: commission rate * estimated conversion rate * traffic
    const estimatedConversionRate = 0.03 // 3% average
    const estimatedEarnings = program.commissionRate * estimatedConversionRate * estimatedTraffic
    
    // Normalize to 0-1 scale (assuming $1000 max potential per 1000 visitors)
    return Math.min(1, estimatedEarnings / 1000)
  }

  // Generate comprehensive program report
  generateProgramReport(program: AffiliateProgram, criteria: AffiliateEvaluationCriteria): string {
    const evaluation = this.evaluateProgram(program, criteria)
    
    return `
AFFILIATE PROGRAM EVALUATION REPORT
====================================

Program: ${program.name}
Network: ${program.network}
Category: ${program.category}

COMMISSION ANALYSIS:
- Rate: ${program.commissionRate}% ${program.commissionType}
- Minimum Payout: $${program.minimumPayout}
- Payment Frequency: ${program.paymentFrequency}

PERFORMANCE METRICS:
- Cookie Duration: ${program.cookieDuration} days
- Program Rating: ${program.rating}/5
- Tracking Quality: ${program.trackingQuality}/5
- Support Quality: ${program.supportQuality}/5
- Reliability: ${program.reliability}/5

EVALUATION RESULTS:
- Overall Score: ${(evaluation.score * 100).toFixed(1)}%
- Passes Criteria: ${evaluation.passes ? 'YES' : 'NO'}

${evaluation.reasons.length > 0 ? 'ISSUES IDENTIFIED:\n- ' + evaluation.reasons.join('\n- ') : 'No issues identified'}

RECOMMENDATION: ${evaluation.passes ? 'APPROVED' : 'REJECTED'}
${evaluation.passes ? 'This program meets all evaluation criteria and is recommended for inclusion.' : 'This program does not meet the minimum criteria for approval.'}
`
  }

  // Compare multiple programs
  comparePrograms(programs: AffiliateProgram[], criteria: AffiliateEvaluationCriteria): {
    rankings: ReturnType<typeof this.rankPrograms>
    bestProgram: AffiliateProgram | null
    averageScore: number
  } {
    const rankings = this.rankPrograms(programs, criteria)
    
    return {
      rankings,
      bestProgram: rankings.length > 0 ? rankings[0].program : null,
      averageScore: rankings.reduce((sum, item) => sum + item.score, 0) / rankings.length
    }
  }
}