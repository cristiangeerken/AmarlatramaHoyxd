import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'

function Planet({ position, size, color, speed, orbitRadius, orbitSpeed, scrollOffset, ring }) {
  const meshRef = useRef()
  const orbitAngle = useRef(Math.random() * Math.PI * 2)
  const basePos = useMemo(() => position, [position])

  useFrame((state, delta) => {
    if (!meshRef.current) return
    orbitAngle.current += delta * orbitSpeed

    const scrollFactor = state.clock.elapsedTime * 0.1
    const xOffset = Math.sin(orbitAngle.current) * orbitRadius
    const zOffset = Math.cos(orbitAngle.current) * orbitRadius * 0.3

    meshRef.current.position.x = basePos[0] + xOffset
    meshRef.current.position.z = basePos[2] + zOffset + Math.sin(scrollFactor) * 0.5
    meshRef.current.rotation.x += delta * speed * 0.5
    meshRef.current.rotation.y += delta * speed
  })

  return (
    <group ref={meshRef} position={position}>
      <Float speed={0.5} floatIntensity={0.2}>
        <mesh>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial
            color={color}
            roughness={0.4}
            metalness={0.1}
            emissive={color}
            emissiveIntensity={0.1}
          />
        </mesh>
        {ring && (
          <mesh rotation={[Math.PI * 0.4, 0, 0]}>
            <ringGeometry args={[size * 1.4, size * 2, 64]} />
            <meshStandardMaterial
              color={color}
              transparent
              opacity={0.3}
              side={2}
              roughness={0.6}
            />
          </mesh>
        )}
      </Float>
    </group>
  )
}

function Particles({ count = 300 }) {
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 50
    }
    return pos
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#758ecd"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -5, -10]} intensity={0.3} color="#3a0842" />
      <Particles />
      <Planet
        position={[-3, 2, -4]}
        size={0.8}
        color="#758ecd"
        speed={0.3}
        orbitRadius={0.5}
        orbitSpeed={0.2}
      />
      <Planet
        position={[4, -1, -5]}
        size={1.2}
        color="#35bbb3"
        speed={0.2}
        orbitRadius={0.8}
        orbitSpeed={0.15}
        ring
      />
      <Planet
        position={[-2, -2, -3]}
        size={0.5}
        color="#0f78bb"
        speed={0.4}
        orbitRadius={0.3}
        orbitSpeed={0.25}
      />
      <Planet
        position={[5, 3, -6]}
        size={0.6}
        color="#08605f"
        speed={0.25}
        orbitRadius={0.6}
        orbitSpeed={0.18}
      />
    </>
  )
}

export default function PlanetCanvas({ scrollProgress = 0 }) {
  return (
    <div className="planet-canvas">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: Math.max(0.15, 1 - scrollProgress * 0.5),
        }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
