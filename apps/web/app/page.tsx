import { HeroSection } from "../components/home/hero-section"
import { Footer } from "../components/layout/footer"
import { Navbar } from "../components/layout/navbar"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
      </main>
      <Footer/>
    </div>
  )
}