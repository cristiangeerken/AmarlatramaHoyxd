import { useScrollProgress } from './hooks/useScrollProgress'
import PlanetCanvas from './components/PlanetCanvas'
import VideoModal from './components/VideoModal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Objectives from './components/Objectives'
import ProgramCarousel from './components/ProgramCarousel'
import CtaBanner from './components/CtaBanner'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const ASSETS = {
  video: 'https://res.cloudinary.com/dtw9ukfpk/video/upload/v1781292846/Video_hero_l2q7wy.mp4',
  logo: 'https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781292846/Logo_k2cpmb.png',
  adCard: 'https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781292846/tarjeta_publicitaria_b2tdes.jpg',
  imageSquare: 'https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781292846/1-1_imagen_cuadrada_de_la_marca_ftjcdw.jpg',
  contact: 'https://res.cloudinary.com/dtw9ukfpk/image/upload/v1781292846/ba788a1f-1a40-4973-a298-8d3bdffcf6ba_blvqch.jpg',
}

export default function App() {
  const scrollProgress = useScrollProgress()

  return (
    <>
      <PlanetCanvas scrollProgress={scrollProgress} />
      <VideoModal videoSrc={ASSETS.video} />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero videoSrc={ASSETS.video} logoSrc={ASSETS.logo} />
        <Objectives />
        <ProgramCarousel />
        <CtaBanner adCard={ASSETS.adCard} imageSquare={ASSETS.imageSquare} />
        <ContactSection contactImg={ASSETS.contact} />
      </main>
      <Footer />
    </>
  )
}
