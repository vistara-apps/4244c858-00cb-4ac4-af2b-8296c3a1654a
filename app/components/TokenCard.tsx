'use client'

import { TrendingUp, TrendingDown, MessageSquare, ArrowUpRight } from 'lucide-react'
import { SentimentIndicator } from './SentimentIndicator'
import { type Token } from '../lib/mockData'

interface TokenCardProps {
  token: Token
}

export function TokenCard({ token }: TokenCardProps) {
  const priceChangePositive = token.priceChange24h >= 0

  return (
    <div className="bg-surface rounded-lg p-6 border border-white/10 hover:border-primary/50 transition-all duration-200 card-shadow group cursor-pointer">
      {/* Token Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
          {token.symbol.slice(0, 2)}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-fg group-hover:text-primary transition-colors duration-200">
            {token.name}
          </h3>
          <p className="text-sm text-fg/60">{token.symbol}</p>
        </div>
        <SentimentIndicator sentiment={token.sentimentScore} size="sm" />
      </div>

      {/* Price Info */}
      <div className="mb-4">
        <div className="text-2xl font-bold text-fg mb-1">
          ${token.price.toFixed(4)}
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          priceChangePositive ? 'text-positive' : 'text-negative'
        }`}>
          {priceChangePositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          {priceChangePositive ? '+' : ''}{token.priceChange24h.toFixed(2)}%
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-white/10">
        <div>
          <div className="text-xs text-fg/60 mb-1">24h Volume</div>
          <div className="text-sm font-semibold text-fg">
            ${(token.volume24h / 1000).toFixed(1)}K
          </div>
        </div>
        <div>
          <div className="text-xs text-fg/60 mb-1">Mentions</div>
          <div className="text-sm font-semibold text-fg">
            {token.farcasterMentions24h}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-accent transition-colors duration-200">
          View Details
          <ArrowUpRight className="w-4 h-4" />
        </button>
        <button className="p-2 border border-white/10 rounded-lg hover:border-primary/50 transition-colors duration-200">
          <MessageSquare className="w-5 h-5 text-fg/60" />
        </button>
      </div>
    </div>
  )
}
