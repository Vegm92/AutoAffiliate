import { AffiliateProgram, AffiliateEvaluationCriteria, AffiliateDiscoveryResult } from '../../types/affiliate'
import { AffiliateDiscoveryService } from './discovery'
import { AffiliateEvaluationService } from './evaluation'

export class AffiliateService {
  private discoveryService: AffiliateDiscoveryService
  private evaluationService: AffiliateEvaluationService
  private discoveredPrograms: AffiliateDiscoveryResult[] = []

  constructor() {
    this.discoveryService = new AffiliateDiscoveryService()
    this.evaluationService = new AffiliateEvaluationService()
  }

  // Main method to find and evaluate high-paying affiliate programs
  async findHighPayingPrograms(criteria?: AffiliateEvaluationCriteria): Promise<{
    discovered: AffiliateDiscoveryResult[]
    evaluated: {
      program: AffiliateProgram
      score: number
      passes: boolean
      reasons: string[]
    }[]
    topPrograms: AffiliateProgram[]
    summary: {
      totalDiscovered: number
      totalPassed: number
      averageScore: number
      bestProgram?: AffiliateProgram
    }
  }> {
    const defaultCriteria: AffiliateEvaluationCriteria = {
      minCommissionRate: 8, // Higher threshold for "high-paying"
      minCookieDuration: 45, // Longer cookie duration
      maxMinimumPayout: 150,
      requiredCategories: [
        'Web Hosting', 'SaaS', 'Financial Services', 'Luxury Goods',
        'Health Supplements', 'Business Services', 'Education',
        'Electronics', 'Fitness', 'Home', 'Travel'
      ],
      excludedCategories: ['Adult', 'Gambling', 'Tobacco'],
      minRating: 4.0,
      minTrackingQuality: 4,
      minSupportQuality: 3,
      minReliability: 4
    }

    const evaluationCriteria = criteria || defaultCriteria

    // Discover new programs
    this.discoveredPrograms = await this.discoveryService.discoverPrograms(evaluationCriteria)
    
    // Evaluate discovered programs
    const evaluationResults = this.discoveredPrograms.map(result => ({
      program: result.program,
      ...this.evaluationService.evaluateProgram(result.program, evaluationCriteria)
    }))

    // Get top programs (score > 0.7)
    const topPrograms = evaluationResults
      .filter(result => result.score > 0.7)
      .sort((a, b) => b.score - a.score)
      .map(result => result.program)

    // Generate summary
    const summary = {
      totalDiscovered: this.discoveredPrograms.length,
      totalPassed: evaluationResults.filter(result => result.passes).length,
      averageScore: evaluationResults.reduce((sum, result) => sum + result.score, 0) / evaluationResults.length,
      bestProgram: topPrograms.length > 0 ? topPrograms[0] : undefined
    }

    return {
      discovered: this.discoveredPrograms,
      evaluated: evaluationResults,
      topPrograms,
      summary
    }
  }

  // Get programs by category
  getProgramsByCategory(category: string): AffiliateDiscoveryResult[] {
    return this.discoveredPrograms.filter(
      result => result.program.category === category
    )
  }

  // Get programs by network
  getProgramsByNetwork(network: string): AffiliateDiscoveryResult[] {
    return this.discoveredPrograms.filter(
      result => result.program.network === network
    )
  }

  // Get top N programs
  getTopPrograms(limit: number = 10): AffiliateProgram[] {
    const evaluationCriteria: AffiliateEvaluationCriteria = {
      minCommissionRate: 5,
      minCookieDuration: 30,
      maxMinimumPayout: 100,
      requiredCategories: [], // All categories
      excludedCategories: ['Adult', 'Gambling', 'Tobacco'],
      minRating: 3.5,
      minTrackingQuality: 3,
      minSupportQuality: 3,
      minReliability: 4
    }

    const programs = this.discoveredPrograms.map(result => result.program)
    const ranked = this.evaluationService.rankPrograms(programs, evaluationCriteria)
    
    return ranked.slice(0, limit).map(item => item.program)
  }

  // Generate comprehensive report
  generateComprehensiveReport(): string {
    if (this.discoveredPrograms.length === 0) {
      return 'No programs discovered yet. Run discovery first.'
    }

    const programs = this.discoveredPrograms.map(result => result.program)
    const evaluationCriteria: AffiliateEvaluationCriteria = {
      minCommissionRate: 5,
      minCookieDuration: 30,
      maxMinimumPayout: 100,
      requiredCategories: [],
      excludedCategories: ['Adult', 'Gambling', 'Tobacco'],
      minRating: 3.5,
      minTrackingQuality: 3,
      minSupportQuality: 3,
      minReliability: 4
    }

    const ranked = this.evaluationService.rankPrograms(programs, evaluationCriteria)
    
    let report = `AFFILIATE PROGRAM DISCOVERY REPORT
===========================================

Total Programs Discovered: ${this.discoveredPrograms.length}
Discovery Date: ${new Date().toLocaleDateString()}

TOP 10 PROGRAMS:
================

`

    ranked.slice(0, 10).forEach((item, index) => {
      report += `${index + 1}. ${item.program.name} (Score: ${(item.score * 100).toFixed(1)}%)\n`
      report += `   Network: ${item.program.network} | Category: ${item.program.category}\n`
      report += `   Commission: ${item.program.commissionRate}% | Cookie: ${item.program.cookieDuration} days\n`
      report += `   Rating: ${item.program.rating}/5 | Payout: $${item.program.minimumPayout}\n\n`
    })

    // Category breakdown
    const categories = new Set(programs.map(p => p.category))
    report += `CATEGORY BREAKDOWN:
===================
\n`

    categories.forEach(category => {
      const categoryPrograms = programs.filter(p => p.category === category)
      const avgCommission = categoryPrograms.reduce((sum, p) => sum + p.commissionRate, 0) / categoryPrograms.length
      report += `${category}: ${categoryPrograms.length} programs, Avg Commission: ${avgCommission.toFixed(1)}%\n`
    })

    // Network breakdown
    const networks = new Set(programs.map(p => p.network))
    report += `\nNETWORK BREAKDOWN:
===================
\n`

    networks.forEach(network => {
      const networkPrograms = programs.filter(p => p.network === network)
      report += `${network}: ${networkPrograms.length} programs\n`
    })

    return report
  }

  // Get all discovered programs
  getAllPrograms(): AffiliateDiscoveryResult[] {
    return this.discoveredPrograms
  }

  // Clear discovered programs
  clearDiscoveredPrograms(): void {
    this.discoveredPrograms = []
  }
}