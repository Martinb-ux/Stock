import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarketTicker from "@/components/MarketTicker";
import ScrollToTop from "@/components/ScrollToTop";

const Layout = ({ children }: {children : React.ReactNode }) => {
    return (
        <main className="min-h-screen flex flex-col text-gray-400">
            <Header />
            <MarketTicker />
            <div className="flex-1">
                {children}
            </div>
            <Footer />
            <ScrollToTop />
        </main>
    )
}
export default Layout
