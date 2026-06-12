import { useState, useEffect } from 'react'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#objetivos', label: 'Objetivos' },
  { href: '#programa', label: 'Programa' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '12px 24px' : '20px 24px',
        background: scrolled
          ? 'rgba(241, 226, 255, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <a
        href="#inicio"
        onClick={(e) => handleClick(e, '#inicio')}
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.2rem',
          color: scrolled ? '#3a0842' : '#f1e2ff',
          fontWeight: 600,
          textDecoration: 'none',
          transition: 'color 0.3s',
        }}
      >
        Amar la trama Hoy
      </a>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: scrolled ? '#3a0842' : '#f1e2ff',
          fontSize: '1.5rem',
          cursor: 'pointer',
          padding: 4,
        }}
        className="menu-toggle"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div
        style={{
          display: 'flex',
          gap: 32,
          alignItems: 'center',
        }}
        className="nav-links"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => handleClick(e, l.href)}
            style={{
              fontFamily: 'Calibri Light, sans-serif',
              fontSize: '0.95rem',
              color: scrolled ? '#391463' : 'rgba(241, 226, 255, 0.85)',
              textDecoration: 'none',
              transition: 'color 0.3s',
              fontWeight: 300,
              letterSpacing: '0.02em',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#35bbb3')}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = scrolled ? '#391463' : 'rgba(241, 226, 255, 0.85)')
            }
          >
            {l.label}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .menu-toggle { display: block !important; }
          .nav-links {
            display: ${menuOpen ? 'flex' : 'none'} !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(241, 226, 255, 0.95);
            backdrop-filter: blur(12px);
            padding: 20px 24px;
            gap: 16px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
          }
          .nav-links a {
            color: #3a0842 !important;
            font-size: 1.1rem !important;
          }
        }
      `}</style>
    </nav>
  )
}
