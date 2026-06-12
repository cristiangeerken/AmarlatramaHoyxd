import { useRef, useEffect, useState } from 'react'

export default function Objectives() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const objectives = [
    'Conocer las características principales de cada uno de los 12 Signos, su composición a través de los 4 elementos y sus representaciones arquetípicas.',
    'Explorar las características de las casas que componen a la Rueda Zodiacal.',
    'Comprender las cualidades de los Aspectos planetarios.',
    'Acercarte a un autoconocimiento profundo a través de la exploración de tu propia Carta Natal.',
  ]

  return (
    <section
      id="objetivos"
      ref={ref}
      style={{
        padding: '100px 24px',
        position: 'relative',
        zIndex: 1,
        background: 'rgba(241, 226, 255, 0.5)',
      }}
    >
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <h2
          style={{
            textAlign: 'center',
            marginBottom: 16,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease',
          }}
        >
          Objetivos
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#391463',
            fontSize: '1.05rem',
            marginBottom: 48,
            maxWidth: 600,
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: 'Playfair Display, serif',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.6s ease 0.1s',
          }}
        >
          Un viaje de descubrimiento astrológico
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 24,
          }}
        >
          {objectives.map((text, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(8px)',
                borderRadius: 20,
                padding: '32px 24px',
                boxShadow: '0 4px 24px rgba(117, 142, 205, 0.1)',
                border: '1px solid rgba(117, 142, 205, 0.2)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.5s ease ${0.15 * (i + 1)}s`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(117, 142, 205, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(117, 142, 205, 0.1)'
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #3a0842, #391463)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#f1e2ff',
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1rem',
                  marginBottom: 16,
                }}
              >
                {i + 1}
              </div>
              <p
                style={{
                  fontFamily: 'Calibri Light, sans-serif',
                  fontSize: '0.95rem',
                  color: '#080e42',
                  lineHeight: 1.6,
                  fontWeight: 300,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
