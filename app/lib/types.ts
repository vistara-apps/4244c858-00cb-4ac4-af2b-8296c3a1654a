export interface User {
  fid: string
  username: string
  displayName: string
  pfpUrl: string
  custodyAddress: string
}

export interface Insight {
  id: string
  tokenId: string
  userId: string
  content: string
  sentiment: 'positive' | 'neutral' | 'negative'
  upvotes: number
  timestamp: Date
}

export interface PortfolioItem {
  userId: string
  tokenAddress: string
  balance: number
  farcasterSentiment: number
}

export interface Alert {
  id: string
  userId: string
  tokenId: string
  type: 'social_mention' | 'sentiment_change' | 'price_change'
  threshold: number
  isActive: boolean
  lastTriggered?: Date
}
