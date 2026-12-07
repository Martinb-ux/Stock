import { TrendingUp, TrendingDown } from "lucide-react"

const CRYPTO = [
  { symbol: "BTC", name: "Bitcoin", price: 97420.50, changePercent: 2.14 },
  { symbol: "ETH", name: "Ethereum", price: 3842.18, changePercent: 1.87 },
  { symbol: "SOL", name: "Solana", price: 241.63, changePercent: 4.32 },
  { symbol: "BNB", name: "BNB", price: 712.44, changePercent: -0.91 },
  { symbol: "XRP", name: "XRP", price: 2.41, changePercent: 3.56 },
  { symbol: "DOGE", name: "Dogecoin", price: 0.4218, changePercent: -1.44 },
]

const CryptoWidget = () => {
  return (
    <div className="bg-gray-800 border border-gray-600 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-200">Crypto</h2>
        <span className="text-xs text-gray-500 bg-gray-700 px-2 py-1 rounded font-mono">LIVE</span>
      </div>

      <div className="space-y-1">
        {CRYPTO.map((coin) => {
          const isPositive = coin.changePercent >= 0
          return (
            <div
              key={coin.symbol}
              className="flex items-center justify-between py-2.5 border-b border-gray-700 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gray-700 flex items-center justify-center">
                  <span className="text-xs font-bold text-yellow-400">{coin.symbol[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-200">{coin.symbol}</p>
                  <p className="text-xs text-gray-500">{coin.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-200">
                  ${coin.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className={`text-xs font-medium flex items-center justify-end gap-0.5 ${isPositive ? "text-teal-400" : "text-red-500"}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {isPositive ? "+" : ""}{coin.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CryptoWidget
