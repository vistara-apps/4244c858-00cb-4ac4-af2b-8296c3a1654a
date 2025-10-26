# DegenScan - Base Mini App

Discover, track, and discuss trending Base tokens with Farcaster insights.

## Features

- 🔥 **Trending Tokens**: Real-time feed of trending Base tokens with social sentiment
- 💼 **Portfolio Tracking**: Monitor your Base holdings with community sentiment analysis
- 🔔 **Custom Alerts**: Set alerts for price changes and sentiment shifts
- 💬 **Community Insights**: Share and discover token research from the Farcaster community
- 🎯 **Social Integration**: Native Farcaster integration with MiniKit

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2) with OnchainKit
- **Social**: Farcaster MiniKit integration
- **Styling**: Tailwind CSS with BASE theme
- **State**: React Query for data fetching

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/       # Reusable UI components
├── lib/             # Utilities and types
├── globals.css      # Global styles with BASE theme
├── layout.tsx       # Root layout with providers
├── page.tsx         # Main app page
└── providers.tsx    # OnchainKit and React Query providers

public/
└── .well-known/
    └── farcaster.json  # Farcaster Mini App manifest
```

## BASE Theme

The app uses the BASE theme with:
- Dark blue background (#0A0A0A)
- Base blue accents (#0052ff)
- Rounded borders and modern card design
- Sentiment indicators (green for bullish, red for bearish)

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Make sure to set environment variables in your deployment platform.

## License

MIT
