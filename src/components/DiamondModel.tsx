import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useScroll, MeshTransmissionMaterial, Sparkles, Float } from "@react-three/drei"
import * as THREE from "three"

const lerp = THREE.MathUtils.lerp

export function DiamondModel() {
  const group = useRef<THREE.Group>(null!)
  const scroll = useScroll()

  useFrame((state, delta) => {
    if (!group.current) return

    const o = scroll.offset
    const damp = 1 - Math.pow(0.001, delta) // smoothing kuat = sangat halus

    // Putaran lambat & terus-menerus
    group.current.rotation.y += delta * 0.12

    // Kemiringan halus dari kursor + scroll
    const targetRotX = state.pointer.y * 0.15 + Math.sin(o * Math.PI) * 0.1
    group.current.rotation.x = lerp(group.current.rotation.x, targetRotX, damp * 0.4)

    // Pergeseran lembut antar-section
    const targetX = Math.sin(o * Math.PI * 1.5) * 1.1
    group.current.position.x = lerp(group.current.position.x, targetX, damp * 0.3)
    const targetY = Math.sin(o * Math.PI) * 0.25
    group.current.position.y = lerp(group.current.position.y, targetY, damp * 0.3)

    // Skala sedikit membesar di section tengah
    const targetScale = lerp(1.0, 1.15, Math.sin(o * Math.PI))
    const s = lerp(group.current.scale.x, targetScale, damp * 0.3)
    group.current.scale.set(s, s, s)
  })

  return (
    <group ref={group}>
      <Sparkles count={26} scale={9} size={1.6} speed={0.04} noise={0.25} opacity={0.55} color="#f3e3b0" />

      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.6}>
        {/* Berlian utama (refraksi kaca) */}
        <mesh scale={[1, 1.25, 1]}>
          <octahedronGeometry args={[1.4, 0]} />
          <MeshTransmissionMaterial
            samples={6}
            resolution={256}
            thickness={1.2}
            roughness={0.05}
            transmission={1}
            ior={2.4}
            chromaticAberration={0.6}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#ffffff"
            attenuationColor="#fbeec2"
            attenuationDistance={2}
          />
        </mesh>

        {/* Kilau inti lembut */}
        <mesh scale={[0.5, 0.62, 0.5]}>
          <octahedronGeometry args={[1.4, 0]} />
          <meshBasicMaterial color="#fff7e0" transparent opacity={0.25} />
        </mesh>
      </Float>
    </group>
  )
}