import React, { useState, useEffect } from 'react'
import { AffiliateService } from '../../lib/affiliates'
import { AffiliateProgram } from '../../types/affiliate'

const AffiliateDiscovery: React.FC = () => {
  const [affiliateService] = useState(() => new AffiliateService())
  const [isDiscovering, setIsDiscovering] = useState(false)
  const [discoveryResults, setDiscoveryResults] = useState<{
    discovered: any[]
    evaluated: any[]
    topPrograms: AffiliateProgram[]
    summary: any
  } | null>(null)
  const [report, setReport] = useState<string>('')

  const discoverPrograms = async () => {
    setIsDiscovering(true)
    try {
      const results = await affiliateService.findHighPayingPrograms()
      setDiscoveryResults(results)
      
      // Generate comprehensive report
      const comprehensiveReport = affiliateService.generateComprehensiveReport()
      setReport(comprehensiveReport)
    } catch (error) {
      console.error('Discovery failed:', error)
    } finally {
      setIsDiscovering(false)
    }
  }

  const clearResults = () => {
    setDiscoveryResults(null)
    setReport('')
    affiliateService.clearDiscoveredPrograms()
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          AI-Powered Affiliate Program Discovery
        </h2>
        
        <p className="text-gray-600 mb-6">
          Discover high-paying affiliate programs automatically using AI-powered research and evaluation.
        </p>

        <div className="mb-6">
          <button
            onClick={discoverPrograms}
            disabled={isDiscovering}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDiscovering ? 'Discovering Programs...' : 'Discover High-Paying Programs'}
          </button>
          
          {discoveryResults && (
            <button
              onClick={clearResults}
              className="ml-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Clear Results
            </button>
          )}
        </div>

        {isDiscovering && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mr-3"></div>
              <span className="text-blue-700">
                Scanning affiliate networks and analyzing programs...
              </span>
            </div>
          </div>
        )}

        {discoveryResults && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-green-800 mb-2">Discovery Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {discoveryResults.summary.totalDiscovered}
                  </div>
                  <div className="text-sm text-green-700">Total Discovered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {discoveryResults.summary.totalPassed}
                  </div>
                  <div className="text-sm text-green-700">Passed Evaluation</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {(discoveryResults.summary.averageScore * 100).toFixed(1)}%
                  </div>
                  <div className="text-sm text-green-700">Average Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {discoveryResults.topPrograms.length}
                  </div>
                  <div className="text-sm text-green-700">Top Programs</div>
                </div>
              </div>
            </div>

            {/* Top Programs */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Top Recommended Programs</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {discoveryResults.topPrograms.slice(0, 6).map((program, index) => (
                  <div key={program.id} className="bg-gray-50 rounded-lg p-4 border">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">
                        {index + 1}. {program.name}
                      </h4>
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                        {program.network}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Commission:</span>
                        <span className="font-semibold text-green-600">
                          {program.commissionRate}% {program.commissionType}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cookie Duration:</span>
                        <span className="font-semibold">{program.cookieDuration} days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Minimum Payout:</span>
                        <span className="font-semibold">${program.minimumPayout}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rating:</span>
                        <span className="font-semibold">{program.rating}/5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Category:</span>
                        <span className="font-semibold">{program.category}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Report */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Comprehensive Report</h3>
              <div className="bg-gray-100 rounded-lg p-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-800">
                  {report}
                </pre>
              </div>
            </div>
          </div>
        )}

        {!isDiscovering && !discoveryResults && (
          <div className="bg-gray-50 rounded-lg p-6 text-center">
            <div className="text-gray-500 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready to Discover</h3>
            <p className="text-gray-600">
              Click the button above to start discovering high-paying affiliate programs.
              The system will analyze networks, evaluate programs, and provide recommendations.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AffiliateDiscovery