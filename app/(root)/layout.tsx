import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Layout = ({ children }: {children : React.ReactNode }) => {
    return (
        <main className="min-h-screen flex flex-col text-gray-400">
            <Header />
            <div className="flex-1">
                {children}
            </div>
            <Footer />
        </main>
    )
}
export default Layout
