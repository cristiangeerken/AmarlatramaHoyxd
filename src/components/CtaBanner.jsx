import { useRef, useEffect, useState } from 'react'

export default function CtaBanner({ adCard, imageSquare }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect() }
      },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      style={{
        padding: '100px 24px',
        position: 'relative',
        zIndex: 1,
        background: 'linear-gradient(135deg, rgba(58, 8, 66, 0.03) 0%, rgba(8, 96, 95, 0.03) 100%)',
      }}
    >
      <div
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 40,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'all 0.6s ease',
          }}
        >
          <img
            src={imageSquare}
            alt="Amar la trama Hoy"
            style={{
              width: '100%',
              maxWidth: 400,
              borderRadius: 24,
              boxShadow: '0 12px 40px rgba(8, 14, 66, 0.15)',
              margin: '0 auto',
            }}
          />
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 0.6s ease 0.2s',
            textAlign: 'center',
          }}
        >
          <img
            src={adCard}
            alt="Tarjeta publicitaria"
            style={{
              width: '100%',
              maxWidth: 360,
              borderRadius: 20,
              marginBottom: 24,
              boxShadow: '0 8px 32px rgba(8, 14, 66, 0.1)',
              margin: '0 auto 24px',
            }}
          />
          <p
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.1rem',
              color: '#3a0842',
              marginBottom: 20,
              lineHeight: 1.6,
            }}
          >
            ¿Lista/o para leer las estrellas en tu propia historia?
          </p>
          <a
            href="#contacto"
            style={{
              display: 'inline-block',
              padding: '14px 40px',
              borderRadius: 30,
              background: 'linear-gradient(135deg, #08605f, #35bbb3)',
              color: '#f1e2ff',
              fontFamily: 'Calibri Light, sans-serif',
              fontSize: '1rem',
              fontWeight: 300,
              letterSpacing: '0.05em',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(8, 96, 95, 0.3)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 28px rgba(8, 96, 95, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(8, 96, 95, 0.3)'
            }}
          >
            Quiero saber más
          </a>
        </div>
      </div>
    </section>
  )
}
