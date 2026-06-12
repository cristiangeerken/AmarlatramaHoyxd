import { useState, useEffect, useRef } from 'react'

export default function VideoModal({ videoSrc }) {
  const [visible, setVisible] = useState(true)
  const [closing, setClosing] = useState(false)
  const videoRef = useRef()

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        closeModal()
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const closeModal = () => {
    setClosing(true)
    setTimeout(() => {
      setVisible(false)
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.currentTime = 0
      }
    }, 400)
  }

  if (!visible) return null

  return (
    <div
      className={`modal-overlay ${closing ? 'closing' : ''}`}
      onClick={closeModal}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        background: 'rgba(8, 14, 66, 0.92)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        opacity: closing ? 0 : 1,
        transition: 'opacity 0.4s ease',
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: 'min(90vw, 800px)',
          aspectRatio: '16 / 9',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          transform: closing ? 'scale(0.95)' : 'scale(1)',
          transition: 'transform 0.4s ease',
        }}
      >
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          playsInline
          controls
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <button
          onClick={closeModal}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid rgba(241, 226, 255, 0.5)',
            background: 'rgba(8, 14, 66, 0.6)',
            color: '#f1e2ff',
            fontSize: 20,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#f1e2ff'
            e.currentTarget.style.background = 'rgba(58, 8, 66, 0.8)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(241, 226, 255, 0.5)'
            e.currentTarget.style.background = 'rgba(8, 14, 66, 0.6)'
          }}
        >
          ✕
        </button>
        <p
          style={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'rgba(241, 226, 255, 0.6)',
            fontSize: '0.8rem',
            fontFamily: 'Calibri Light, sans-serif',
            whiteSpace: 'nowrap',
          }}
        >
          Haz clic en cualquier parte para cerrar
        </p>
      </div>
    </div>
  )
}
