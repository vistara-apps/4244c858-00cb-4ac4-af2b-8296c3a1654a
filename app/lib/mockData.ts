export interface Token {
  address: string
  name: string
  symbol: string
  price: number
  priceChange24h: number
  volume24h: number
  imageUrl: string
  sentimentScore: number
  farcasterMentions24h: number
  farcasterActiveUsers: number
}

export const mockTokens: Token[] = [
  {
    address: '0x1234567890abcdef1234567890abcdef12345678',
    name: 'Base Degen',
    symbol: 'DEGEN',
    price: 0.0234,
    priceChange24h: 15.67,
    volume24h: 1250000,
    imageUrl: '/tokens/degen.png',
    sentimentScore: 0.78,
    farcasterMentions24h: 342,
    farcasterActiveUsers: 156,
  },
  {
    address: '0x2345678901bcdef2345678901bcdef234567890',
    name: 'Higher',
    symbol: 'HIGHER',
    price: 0.0156,
    priceChange24h: 8.45,
    volume24h: 890000,
    imageUrl: '/tokens/higher.png',
    sentimentScore: 0.65,
    farcasterMentions24h: 278,
    farcasterActiveUsers: 124,
  },
  {
    address: '0x3456789012cdef3456789012cdef345678901234',
    name: 'Moxie',
    symbol: 'MOXIE',
    price: 0.0089,
    priceChange24h: -3.21,
    volume24h: 567000,
    imageUrl: '/tokens/moxie.png',
    sentimentScore: 0.42,
    farcasterMentions24h: 189,
    farcasterActiveUsers: 87,
  },
  {
    address: '0x4567890123def4567890123def456789012345678',
    name: 'Enjoy',
    symbol: 'ENJOY',
    price: 0.0312,
    priceChange24h: 22.34,
    volume24h: 2100000,
    imageUrl: '/tokens/enjoy.png',
    sentimentScore: 0.82,
    farcasterMentions24h: 456,
    farcasterActiveUsers: 203,
  },
  {
    address: '0x5678901234ef5678901234ef567890123456789',
    name: 'Toshi',
    symbol: 'TOSHI',
    price: 0.0198,
    priceChange24h: -5.67,
    volume24h: 734000,
    imageUrl: '/tokens/toshi.png',
    sentimentScore: 0.38,
    farcasterMentions24h: 167,
    farcasterActiveUsers: 92,
  },
  {
    address: '0x6789012345f6789012345f678901234567890123',
    name: 'Based',
    symbol: 'BASED',
    price: 0.0445,
    priceChange24h: 12.89,
    volume24h: 1680000,
    imageUrl: '/tokens/based.png',
    sentimentScore: 0.71,
    farcasterMentions24h: 312,
    farcasterActiveUsers: 145,
  },
]
