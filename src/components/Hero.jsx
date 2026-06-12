export default function Hero({ videoSrc, logoSrc }) {
  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        height: '60vh',
        minHeight: 400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(58, 8, 66, 0.65) 0%, rgba(57, 20, 99, 0.45) 50%, rgba(8, 14, 66, 0.7) 100%)',
          backdropFilter: 'blur(2px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          padding: '0 24px',
          maxWidth: 700,
        }}
      >
        <img
          src={logoSrc}
          alt="Amar la trama Hoy"
          style={{
            width: 'clamp(120px, 20vw, 200px)',
            margin: '0 auto 24px',
            filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.3))',
          }}
        />
        <h1
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)',
            color: '#f1e2ff',
            fontWeight: 600,
            lineHeight: 1.2,
            letterSpacing: '0.02em',
            textShadow: '0 2px 20px rgba(0,0,0,0.4)',
          }}
        >
          Iniciación en Astrología
        </h1>
        <p
          style={{
            fontFamily: 'Calibri Light, sans-serif',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'rgba(241, 226, 255, 0.85)',
            marginTop: 12,
            fontWeight: 300,
            letterSpacing: '0.04em',
            textShadow: '0 1px 10px rgba(0,0,0,0.3)',
          }}
        >
          a través de tu propia Carta Natal
        </p>
      </div>
    </section>
  )
}
