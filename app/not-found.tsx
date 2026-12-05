import Link from "next/link"
import { TrendingDown, Home, Search } from "lucide-react"

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <div className="bg-gray-800 border border-gray-600 rounded-full p-6">
            <TrendingDown className="h-16 w-16 text-red-500" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-bold text-yellow-400">404</h1>
          <h2 className="text-2xl font-semibold text-gray-200">Page Not Found</h2>
          <p className="text-gray-500">
            Looks like this stock has been delisted. The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-semibold rounded-lg transition-colors">
              <Home className="h-4 w-4" />
              Go to Dashboard
            </button>
          </Link>
          <Link href="/search">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-gray-300 font-semibold rounded-lg transition-colors">
              <Search className="h-4 w-4" />
              Search Stocks
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
