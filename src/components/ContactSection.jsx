import { useRef, useEffect, useState } from 'react'

export default function ContactSection({ contactImg }) {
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
      id="contacto"
      ref={ref}
      style={{
        padding: '100px 24px',
        position: 'relative',
        zIndex: 1,
        background: 'linear-gradient(180deg, rgba(241, 226, 255, 0.3) 0%, rgba(117, 142, 205, 0.08) 100%)',
      }}
    >
      <div
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 48,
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
          <h2
            style={{
              marginBottom: 16,
            }}
          >
            Conectemos
          </h2>
          <p
            style={{
              fontFamily: 'Calibri Light, sans-serif',
              fontSize: '1rem',
              color: '#080e42',
              lineHeight: 1.7,
              marginBottom: 32,
              fontWeight: 300,
            }}
          >
            Si sentís el llamado de las estrellas y querés sumergirte en esta
            experiencia de autoconocimiento, escribime. Las plazas son
            limitadas para poder acompañar cada proceso de manera cercana.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: 'Calibri Light, sans-serif',
                fontSize: '1rem',
                color: '#391463',
                textDecoration: 'none',
                padding: '12px 20px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.6)',
                transition: 'all 0.3s ease',
                fontWeight: 300,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.9)'
                e.currentTarget.style.transform = 'translateX(4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.6)'
                e.currentTarget.style.transform = 'translateX(0)'
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>📷</span>
              Instagram
            </a>

            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: 'Calibri Light, sans-serif',
                fontSize: '1rem',
                color: '#391463',
                textDecoration: 'none',
                padding: '12px 20px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.6)',
                transition: 'all 0.3s ease',
                fontWeight: 300,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.9)'
                e.currentTarget.style.transform = 'translateX(4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.6)'
                e.currentTarget.style.transform = 'translateX(0)'
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>💬</span>
              WhatsApp
            </a>

            <a
              href="mailto:hola@amarlatramahoy.com"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: 'Calibri Light, sans-serif',
                fontSize: '1rem',
                color: '#391463',
                textDecoration: 'none',
                padding: '12px 20px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.6)',
                transition: 'all 0.3s ease',
                fontWeight: 300,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.9)'
                e.currentTarget.style.transform = 'translateX(4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.6)'
                e.currentTarget.style.transform = 'translateX(0)'
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>✉</span>
              hola@amarlatramahoy.com
            </a>
          </div>
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 0.6s ease 0.2s',
          }}
        >
          <img
            src={contactImg}
            alt="Contacto Amar la trama Hoy"
            style={{
              width: '100%',
              maxWidth: 400,
              borderRadius: 24,
              boxShadow: '0 12px 40px rgba(8, 14, 66, 0.15)',
              margin: '0 auto',
            }}
          />
        </div>
      </div>
    </section>
  )
}
