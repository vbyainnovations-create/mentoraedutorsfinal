import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Programs from '@/components/Programs'
import Trust from '@/components/Trust'
import EdutorCTA from '@/components/EdutorCTA'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Programs />
        <Trust />
        <EdutorCTA />
      </main>
      <Footer />
    </>
  )
}
