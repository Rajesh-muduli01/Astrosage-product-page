import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HeroSection from '../sections/HeroSection'
import AISection from '../sections/AISection'
import ZodiacRailSection from '../sections/ZodiacRailSection'
import ToolsSection from '../sections/ToolsSection'
import AstrologersSection from '../sections/AstrologersSection'
import TestimonialsSection from '../sections/TestimonialsSection'

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: '#04020d' }}>
      <Navbar />
      <HeroSection />
      <ZodiacRailSection />
      <ToolsSection />
      <AISection />
      <AstrologersSection />
      <TestimonialsSection />
      <Footer />
    </div>
  )
}
