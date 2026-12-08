import { TrendingUp, TrendingDown, Bitcoin } from "lucide-react"

const CRYPTO_LIST = [
  { symbol: "BTC", name: "Bitcoin", price: 97420.50, change: 2041.30, changePercent: 2.14, marketCap: "$1.92T", volume: "42.1B", supply: "19.7M" },
  { symbol: "ETH", name: "Ethereum", price: 3842.18, change: 70.41, changePercent: 1.87, marketCap: "$462.1B", volume: "18.3B", supply: "120.3M" },
  { symbol: "SOL", name: "Solana", price: 241.63, change: 10.03, changePercent: 4.32, marketCap: "$114.2B", volume: "6.8B", supply: "472.8M" },
  { symbol: "BNB", name: "BNB", price: 712.44, change: -6.54, changePercent: -0.91, marketCap: "$103.5B", volume: "2.1B", supply: "145.3M" },
  { symbol: "XRP", name: "XRP", price: 2.41, change: 0.083, changePercent: 3.56, marketCap: "$138.4B", volume: "9.2B", supply: "57.4B" },
  { symbol: "DOGE", name: "Dogecoin", price: 0.4218, change: -0.0062, changePercent: -1.44, marketCap: "$61.8B", volume: "3.4B", supply: "146.5B" },
  { symbol: "ADA", name: "Cardano", price: 1.08, change: 0.031, changePercent: 2.96, marketCap: "$38.2B", volume: "1.1B", supply: "35.4B" },
  { symbol: "AVAX", name: "Avalanche", price: 42.17, change: -0.84, changePercent: -1.95, marketCap: "$17.3B", volume: "612M", supply: "410.6M" },
  { symbol: "LINK", name: "Chainlink", price: 24.83, change: 0.91, changePercent: 3.80, marketCap: "$15.6B", volume: "894M", supply: "628.5M" },
  { symbol: "DOT", name: "Polkadot", price: 9.14, change: -0.21, changePercent: -2.24, marketCap: "$13.1B", volume: "421M", supply: "1.43B" },
]

const CryptoPage = () => {
  return (
    <div className="container py-8 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-yellow-400 mb-1">
          <Bitcoin className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-widest">Digital Assets</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-100">Cryptocurrency</h1>
        <p className="text-gray-500 mt-1">Top {CRYPTO_LIST.length} cryptocurrencies by market cap</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Market Cap", value: "$2.94T", change: "+1.82%", positive: true },
          { label: "24h Volume", value: "$84.5B", change: "+5.21%", positive: true },
          { label: "BTC Dominance", value: "54.2%", change: "-0.3%", positive: false },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-800 border border-gray-600 rounded-xl p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-100">{stat.value}</p>
            <p className={`text-sm font-semibold mt-1 ${stat.positive ? "text-teal-400" : "text-red-500"}`}>
              {stat.change} today
            </p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-gray-800 border border-gray-600 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="table-header-row">
              <th className="text-left py-3 pl-4 text-sm font-medium">#</th>
              <th className="text-left py-3 px-4 text-sm font-medium">Name</th>
              <th className="text-right py-3 px-4 text-sm font-medium">Price</th>
              <th className="text-right py-3 px-4 text-sm font-medium">24h %</th>
              <th className="text-right py-3 px-4 text-sm font-medium hidden sm:table-cell">Market Cap</th>
              <th className="text-right py-3 px-4 text-sm font-medium hidden md:table-cell">Volume</th>
              <th className="text-right py-3 px-4 text-sm font-medium hidden lg:table-cell">Supply</th>
            </tr>
          </thead>
          <tbody>
            {CRYPTO_LIST.map((coin, i) => {
              const isPositive = coin.changePercent >= 0
              return (
                <tr key={coin.symbol} className="table-row">
                  <td className="py-4 pl-4 text-sm text-gray-500">{i + 1}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-yellow-400">{coin.symbol[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-200">{coin.name}</p>
                        <p className="text-xs text-gray-500 font-mono">{coin.symbol}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-sm font-semibold text-gray-200">
                    ${coin.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className={`flex items-center justify-end gap-1 text-sm font-semibold ${isPositive ? "text-teal-400" : "text-red-500"}`}>
                      {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                      {isPositive ? "+" : ""}{coin.changePercent.toFixed(2)}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right text-sm text-gray-400 hidden sm:table-cell">{coin.marketCap}</td>
                  <td className="py-4 px-4 text-right text-sm text-gray-400 hidden md:table-cell">{coin.volume}</td>
                  <td className="py-4 px-4 text-right text-sm text-gray-400 hidden lg:table-cell">{coin.supply}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CryptoPage
