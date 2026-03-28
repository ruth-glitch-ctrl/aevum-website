import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import SpecsSection from '@/components/SpecsSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import SlidePanel from '@/components/SlidePanel'
import { PanelProvider } from '@/lib/panelContext'

export default function Home() {
  return (
    <PanelProvider>
      <main className="bg-black min-h-screen">
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <SpecsSection />
        <CTASection />
        <Footer />
      </main>
      <SlidePanel />
    </PanelProvider>
  )
}
