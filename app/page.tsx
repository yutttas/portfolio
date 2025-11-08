import Header from '@/components/Header'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import ValuesSection from '@/components/ValuesSection'
import CareerTimeline from '@/components/CareerTimeline'
import SideProjectsSection from '@/components/SideProjectsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <AboutSection />
      <ValuesSection />
      <CareerTimeline />
      <SideProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
