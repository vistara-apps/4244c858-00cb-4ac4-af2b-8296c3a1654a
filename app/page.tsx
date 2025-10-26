'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Search, Wallet, Bell, TrendingDown, ArrowUpRight } from 'lucide-react'
import { TokenCard } from './components/TokenCard'
import { SentimentIndicator } from './components/SentimentIndicator'
import { ConnectWalletButton } from './components/ConnectWalletButton'
import { mockTokens, type Token } from './lib/mockData'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'trending' | 'portfolio' | 'alerts'>('trending')
  const [searchQuery, setSearchQuery] = useState('')
  const [tokens, setTokens] = useState<Token[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setTokens(mockTokens)
      setIsLoading(false)
    }, 800)
  }, [])

  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-fg">DegenScan</h1>
                <p className="text-xs text-fg/60">Base Token Discovery</p>
              </div>
            </div>
            <ConnectWalletButton />
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-fg/40" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-white/10 rounded-lg pl-12 pr-4 py-3 text-fg placeholder:text-fg/40 focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex gap-2 border-b border-white/10">
          <button
            onClick={() => setActiveTab('trending')}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'trending'
                ? 'border-primary text-primary'
                : 'border-transparent text-fg/60 hover:text-fg'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            Trending
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'portfolio'
                ? 'border-primary text-primary'
                : 'border-transparent text-fg/60 hover:text-fg'
            }`}
          >
            <Wallet className="w-4 h-4" />
            Portfolio
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors duration-200 border-b-2 ${
              activeTab === 'alerts'
                ? 'border-primary text-primary'
                : 'border-transparent text-fg/60 hover:text-fg'
            }`}
          >
            <Bell className="w-4 h-4" />
            Alerts
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'trending' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-fg">Trending Tokens</h2>
              <div className="flex items-center gap-2 text-sm text-fg/60">
                <div className="w-2 h-2 rounded-full bg-positive animate-pulse" />
                Live
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-surface rounded-lg p-6 animate-pulse">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-white/10" />
                      <div className="flex-1">
                        <div className="h-4 bg-white/10 rounded w-24 mb-2" />
                        <div className="h-3 bg-white/10 rounded w-16" />
                      </div>
                    </div>
                    <div className="h-8 bg-white/10 rounded mb-2" />
                    <div className="h-4 bg-white/10 rounded w-32" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTokens.map((token) => (
                  <TokenCard key={token.address} token={token} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="text-center py-16">
            <Wallet className="w-16 h-16 text-fg/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-fg mb-2">Connect Your Wallet</h3>
            <p className="text-fg/60 mb-6">
              Connect your wallet to view your Base portfolio and sentiment analysis
            </p>
            <ConnectWalletButton />
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="text-center py-16">
            <Bell className="w-16 h-16 text-fg/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-fg mb-2">No Alerts Set</h3>
            <p className="text-fg/60 mb-6">
              Set custom alerts for price changes and social sentiment shifts
            </p>
            <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-colors duration-200">
              Create Alert
            </button>
          </div>
        )}
      </main>

      {/* Stats Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl font-bold text-fg mb-1">1,247</div>
              <div className="text-sm text-fg/60">Tokens Tracked</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-fg mb-1">24.5K</div>
              <div className="text-sm text-fg/60">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-fg mb-1">$2.4M</div>
              <div className="text-sm text-fg/60">24h Volume</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-fg mb-1">156</div>
              <div className="text-sm text-fg/60">Insights Today</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
