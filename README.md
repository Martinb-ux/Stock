# Vertex — Stock Tracking Dashboard

A real-time stock tracking web app built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. Track prices, monitor your watchlist, view sector performance, and stay on top of market news.

## Features

- **Market Overview** — Live-style scrolling ticker, S&P 500 / NASDAQ / Dow Jones index bar
- **Trending Stocks** — Most active stocks with price, change %, and volume
- **Top Gainers & Losers** — Daily winners and losers at a glance
- **Sector Performance** — Visual bar chart breakdown across 8 market sectors
- **Portfolio Summary** — Holdings tracker with allocation chart and total value
- **Stock Detail Page** — Per-stock view with open/high/low, key stats, and company info
- **Search** — Filter stocks by ticker or company name in real time
- **Watchlist** — Track saved stocks in a sortable table with a price alerts panel
- **Market News** — Latest headlines with source, summary, and time
- **Loading Skeletons** — Smooth animated placeholders while content loads
- **Custom 404 Page** — Styled not-found page matching the app theme

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router, server components, file-based routing
- [TypeScript](https://www.typescriptlang.org) — Full type safety across components
- [Tailwind CSS v4](https://tailwindcss.com) — Utility-first styling with custom design tokens
- [shadcn/ui](https://ui.shadcn.com) — Accessible UI primitives
- [Lucide React](https://lucide.dev) — Icon library

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
app/
├── (root)/
│   ├── page.tsx           # Homepage / dashboard
│   ├── search/page.tsx    # Stock search
│   ├── watchlist/page.tsx # Watchlist & alerts
│   ├── stock/[symbol]/    # Stock detail page
│   └── loading.tsx        # Route-level loading skeleton
├── not-found.tsx          # Custom 404 page
components/
├── StockCard.tsx          # Stock price card
├── StockSkeleton.tsx      # Loading skeleton
├── GainersLosers.tsx      # Top gainers & losers panel
├── SectorPerformance.tsx  # Sector breakdown chart
├── PortfolioSummary.tsx   # Portfolio holdings & allocation
├── NewsCard.tsx           # Market news card
├── MarketTicker.tsx       # Scrolling price ticker
├── Header.tsx             # Navigation header
└── Footer.tsx             # Site footer
lib/
├── types.ts               # Shared TypeScript interfaces
└── constants.ts           # Nav items
```

## License

MIT
