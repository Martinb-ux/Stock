import Link from "next/link"
import Image from "next/image"

const Footer = () => {
  return (
    <footer className="border-t border-gray-700 bg-gray-800 mt-auto">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/">
              <Image src="/assets/icons/logo.svg" alt="Vertex logo" width={110} height={26} className="h-6 w-auto" />
            </Link>
            <p className="text-xs text-gray-500">Real-time stock tracking & alerts</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/" className="footer-link">Dashboard</Link>
            <Link href="/search" className="footer-link">Search</Link>
            <Link href="/watchlist" className="footer-link">Watchlist</Link>
          </nav>

          <p className="text-xs text-gray-600 text-center md:text-right">
            © {new Date().getFullYear()} Vertex. Data for informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
