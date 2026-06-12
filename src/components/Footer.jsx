export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '40px 24px',
        background: 'linear-gradient(135deg, #3a0842, #391463)',
        color: 'rgba(241, 226, 255, 0.7)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '1.1rem',
            color: '#f1e2ff',
            marginBottom: 8,
          }}
        >
          Amar la trama Hoy
        </p>
        <p
          style={{
            fontFamily: 'Calibri Light, sans-serif',
            fontSize: '0.85rem',
            fontWeight: 300,
          }}
        >
          Iniciación en Astrología — a través de tu propia Carta Natal
        </p>
        <div
          style={{
            width: 40,
            height: 1,
            background: 'rgba(241, 226, 255, 0.2)',
            margin: '16px auto',
          }}
        />
        <p
          style={{
            fontFamily: 'Calibri Light, sans-serif',
            fontSize: '0.75rem',
            fontWeight: 300,
            color: 'rgba(241, 226, 255, 0.4)',
          }}
        >
          &copy; {new Date().getFullYear()} — Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}
