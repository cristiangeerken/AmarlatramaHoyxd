import { useRef, useEffect, useState } from 'react'

const modules = [
  {
    title: 'Módulo 1',
    subtitle: 'La Rueda Zodiacal',
    content: 'Introducción a la rueda zodiacal como mapa del cielo y espejo del alma. Comprenderemos su estructura circular y el sentido de la totalidad que representa.',
    color: '#3a0842',
    icon: '☉',
  },
  {
    title: 'Módulo 2',
    subtitle: 'Los 12 Signos',
    content: '¿Cuáles son sus características principales? ¿Qué relación tienen con las distintas casas dentro de la Rueda Zodiacal? Un recorrido por cada signo y su energyía única.',
    color: '#391463',
    icon: '☽',
  },
  {
    title: 'Módulo 3',
    subtitle: 'Los 4 Elementos',
    content: 'Fuego, Tierra, Aire y Agua. Sus cualidades, cómo se manifiestan en cada signo y cómo reconocerlos en tu propia carta natal.',
    color: '#08605f',
    icon: '△',
  },
  {
    title: 'Módulo 4',
    subtitle: '¿Qué contiene una Carta Natal?',
    content: 'Descubre los componentes esenciales de una carta natal: planetas, casas, signos y aspectos. Las piezas fundamentales del rompecabezas astrológico.',
    color: '#0f78bb',
    icon: '◈',
  },
  {
    title: 'Módulo 5',
    subtitle: 'Los 7 Planetas Sagrados',
    content: 'Sol, Luna, Mercurio, Venus y Marte. Su representación arquetípica en relación al psiquismo humano. Las energías personales que configuran tu personalidad.',
    color: '#35bbb3',
    icon: '♄',
  },
  {
    title: 'Módulo 6',
    subtitle: 'Los Planetas Sociales',
    content: 'Júpiter y Saturno. Características e influencias. Cómo estos planetas marcan nuestros patrones sociales, creencias y estructuras.',
    color: '#08605f',
    icon: '♃',
  },
  {
    title: 'Módulo 7',
    subtitle: 'Planetas Trans-personales',
    content: 'Urano, Neptuno, Plutón. Características e influencias. Las energías generacionales que nos conectan con lo trascendente.',
    color: '#3a0842',
    icon: '♆',
  },
  {
    title: 'Módulo 8',
    subtitle: 'Exploración de la Rueda Zodiacal',
    content: 'Análisis de la propia Carta Natal. ¿Cómo utilizamos las cualidades de los signos para leer los aspectos planetarios? ¿Qué representan las Casas? ¿Qué son los Aspectos?',
    color: '#391463',
    icon: '✦',
  },
  {
    title: 'Módulo 9',
    subtitle: 'Lectura y Escritura Creativa',
    content: 'Ascendente, Medio Cielo y Nodos. Instrucciones para leer tu propia carta y las de otras personas. Invitación a la escritura creativa y la poesía como herramienta de autoconocimiento.',
    color: '#0f78bb',
    icon: '✧',
  },
]

export default function ProgramCarousel() {
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      const cardWidth = el.querySelector('.module-card')?.offsetWidth || 300
      const gap = 24
      const scrollPos = el.scrollLeft
      const idx = Math.round(scrollPos / (cardWidth + gap))
      setActiveIndex(Math.min(idx, modules.length - 1))
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="programa"
      ref={sectionRef}
      style={{
        padding: '100px 0',
        position: 'relative',
        zIndex: 1,
        background: 'linear-gradient(180deg, rgba(117, 142, 205, 0.08) 0%, rgba(241, 226, 255, 0.3) 100%)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <h2
          style={{
            textAlign: 'center',
            marginBottom: 8,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease',
          }}
        >
          Programa
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#391463',
            fontSize: '1rem',
            marginBottom: 48,
            fontFamily: 'Calibri Light, sans-serif',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.5s ease 0.1s',
          }}
        >
          Desliza horizontalmente para explorar los módulos
        </p>
      </div>

      <div
        style={{
          position: 'relative',
          padding: '0 24px',
        }}
      >
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: 24,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            paddingBottom: 16,
            scrollbarWidth: 'thin',
          }}
          className="carousel-track"
        >
          {modules.map((m, i) => (
            <article
              key={i}
              className="module-card"
              style={{
                flex: '0 0 min(320px, 80vw)',
                scrollSnapAlign: 'start',
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(12px)',
                borderRadius: 24,
                padding: 36,
                boxShadow: '0 8px 32px rgba(117, 142, 205, 0.12)',
                border: '1px solid rgba(117, 142, 205, 0.15)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.5s ease ${0.08 * i}s`,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'grab',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: `${m.color}12`,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  fontSize: '2rem',
                  marginBottom: 12,
                  display: 'inline-block',
                }}
              >
                {m.icon}
              </div>
              <p
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '0.8rem',
                  color: m.color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: 4,
                }}
              >
                {m.title}
              </p>
              <h3
                style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.4rem',
                  color: m.color,
                  marginBottom: 12,
                  lineHeight: 1.3,
                }}
              >
                {m.subtitle}
              </h3>
              <p
                style={{
                  fontFamily: 'Calibri Light, sans-serif',
                  fontSize: '0.9rem',
                  color: '#080e42',
                  lineHeight: 1.7,
                  fontWeight: 300,
                }}
              >
                {m.content}
              </p>
              <div
                style={{
                  marginTop: 20,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: m.color,
                  }}
                />
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: m.color,
                    fontFamily: 'Calibri Light, sans-serif',
                  }}
                >
                  {i + 1} / {modules.length}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginTop: 32,
        }}
      >
        {modules.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              const el = scrollRef.current
              if (!el) return
              const card = el.querySelector('.module-card')
              if (!card) return
              const cardWidth = card.offsetWidth
              const gap = 24
              el.scrollTo({
                left: i * (cardWidth + gap),
                behavior: 'smooth',
              })
            }}
            style={{
              width: activeIndex === i ? 28 : 8,
              height: 8,
              borderRadius: 4,
              border: 'none',
              background: activeIndex === i ? '#3a0842' : 'rgba(58, 8, 66, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
            aria-label={`Ir al módulo ${i + 1}`}
          />
        ))}
      </div>

      <style>{`
        .carousel-track::-webkit-scrollbar {
          height: 4px;
        }
        .carousel-track::-webkit-scrollbar-track {
          background: transparent;
        }
        .carousel-track::-webkit-scrollbar-thumb {
          background: rgba(117, 142, 205, 0.3);
          border-radius: 2px;
        }
        .module-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .module-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 12px 40px rgba(117, 142, 205, 0.2) !important;
        }
      `}</style>
    </section>
  )
}
