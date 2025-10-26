'use client'

interface SentimentIndicatorProps {
  sentiment: number
  size?: 'sm' | 'md' | 'lg'
}

export function SentimentIndicator({ sentiment, size = 'md' }: SentimentIndicatorProps) {
  const getSentimentColor = () => {
    if (sentiment >= 0.6) return 'positive'
    if (sentiment <= 0.4) return 'negative'
    return 'neutral'
  }

  const getSentimentLabel = () => {
    if (sentiment >= 0.6) return 'Bullish'
    if (sentiment <= 0.4) return 'Bearish'
    return 'Neutral'
  }

  const color = getSentimentColor()
  const label = getSentimentLabel()

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  const colorClasses = {
    positive: 'bg-positive/20 text-positive border-positive/30',
    negative: 'bg-negative/20 text-negative border-negative/30',
    neutral: 'bg-white/10 text-fg/60 border-white/20',
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium ${sizeClasses[size]} ${colorClasses[color]}`}
    >
      <div className={`w-1.5 h-1.5 rounded-full ${
        color === 'positive' ? 'bg-positive' : color === 'negative' ? 'bg-negative' : 'bg-white/40'
      }`} />
      {label}
    </div>
  )
}
