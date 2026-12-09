import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface ThreeMascotProps {
  mood?: 'curious' | 'happy' | 'celebrating'
  size?: number
  className?: string
  interactive?: boolean
  label?: string
}

export default function ThreeMascot({
  mood = 'curious',
  size = 220,
  className = '',
  interactive = true,
  label = 'همراه هوشمند واژیار',
}: ThreeMascotProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [currentMood, setCurrentMood] = useState(mood)
  const [sayText, setSayText] = useState('')
  const animFrameRef = useRef<number | null>(null)
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  useEffect(() => {
    setCurrentMood(mood)
  }, [mood])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    // Check prefers-reduced-motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000)
    camera.position.z = 4.2

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(size, size)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Master Group
    const mascotGroup = new THREE.Group()
    scene.add(mascotGroup)

    // Main Head/Body Sphere (Iridescent Glass/Cyber aesthetic)
    const bodyGeometry = new THREE.SphereGeometry(1.05, 36, 36)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x6e48ff,
      emissive: 0x241169,
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      transmission: 0.35,
      opacity: 0.95,
      transparent: true,
    })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    mascotGroup.add(body)

    // Glowing Inner Core
    const coreGeo = new THREE.SphereGeometry(0.72, 24, 24)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x35c9e6,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    mascotGroup.add(core)

    // Floating Halo Rings (Orbitals)
    const ringGeo = new THREE.TorusGeometry(1.35, 0.035, 16, 64)
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x35c9e6,
      emissive: 0x17b8d6,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8,
    })
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7054f2,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8,
    })

    const ring1 = new THREE.Mesh(ringGeo, ringMat1)
    ring1.rotation.x = Math.PI / 3
    ring1.rotation.y = Math.PI / 6
    mascotGroup.add(ring1)

    const ring2 = new THREE.Mesh(ringGeo, ringMat2)
    ring2.rotation.x = -Math.PI / 4
    ring2.rotation.y = -Math.PI / 5
    mascotGroup.add(ring2)

    // Expressive Eyes (Visor / Digital Face)
    const eyeGroup = new THREE.Group()
    eyeGroup.position.set(0, 0.15, 0.96)
    mascotGroup.add(eyeGroup)

    const eyeGeo = new THREE.CapsuleGeometry(0.12, 0.18, 12, 16)
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xb9f3ff })

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat)
    leftEye.position.set(-0.35, 0, 0)
    leftEye.rotation.z = 0.08
    eyeGroup.add(leftEye)

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat.clone())
    rightEye.position.set(0.35, 0, 0)
    rightEye.rotation.z = -0.08
    eyeGroup.add(rightEye)

    // Cute Cheeks / Glow dots
    const cheekGeo = new THREE.CircleGeometry(0.08, 16)
    const cheekMat = new THREE.MeshBasicMaterial({
      color: 0xff6b8b,
      transparent: true,
      opacity: 0.6,
    })
    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat)
    leftCheek.position.set(-0.52, -0.22, 0.92)
    leftCheek.rotation.y = -0.3
    eyeGroup.add(leftCheek)

    const rightCheek = new THREE.Mesh(cheekGeo, cheekMat)
    rightCheek.position.set(0.52, -0.22, 0.92)
    rightCheek.rotation.y = 0.3
    eyeGroup.add(rightCheek)

    // Floating sparkles/satellites
    const sparkleGroup = new THREE.Group()
    mascotGroup.add(sparkleGroup)
    const sparkleGeo = new THREE.OctahedronGeometry(0.09, 0)
    const sparkleMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      emissive: 0xffa500,
      emissiveIntensity: 0.8,
    })

    const sparkles: THREE.Mesh[] = []
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(sparkleGeo, sparkleMat)
      const angle = (i / 4) * Math.PI * 2
      sp.position.set(Math.cos(angle) * 1.5, Math.sin(angle) * 0.8, (Math.random() - 0.5) * 0.8)
      sparkleGroup.add(sp)
      sparkles.push(sp)
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9)
    scene.add(ambientLight)

    const dirLight1 = new THREE.DirectionalLight(0x35c9e6, 2.2)
    dirLight1.position.set(3, 4, 3)
    scene.add(dirLight1)

    const dirLight2 = new THREE.DirectionalLight(0xa78bfa, 2.0)
    dirLight2.position.set(-3, -2, 2)
    scene.add(dirLight2)

    const pointLight = new THREE.PointLight(0xffffff, 1.5, 10)
    pointLight.position.set(0, 1.5, 2)
    scene.add(pointLight)

    // Mouse movement handler
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const clientX = e.clientX - rect.left
      const clientY = e.clientY - rect.top
      mouseRef.current.targetX = (clientX / rect.width - 0.5) * 2
      mouseRef.current.targetY = -(clientY / rect.height - 0.5) * 2
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    // Animation loop
    let clock = new THREE.Clock()
    let blinkTimer = 0
    let isBlinking = false

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate)

      const delta = clock.getDelta()
      const elapsed = clock.getElapsedTime()

      // Smooth mouse follow
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08

      if (!reducedMotion) {
        // Floating bobbing motion
        mascotGroup.position.y = Math.sin(elapsed * 1.8) * 0.12

        // Rotate towards mouse cursor with limits
        mascotGroup.rotation.y = mouseRef.current.x * 0.45 + Math.sin(elapsed * 0.5) * 0.08
        mascotGroup.rotation.x = -mouseRef.current.y * 0.35 + Math.cos(elapsed * 0.7) * 0.05

        // Orbit rings rotation
        ring1.rotation.z += 0.012
        ring2.rotation.z -= 0.016
        core.rotation.y += 0.008

        // Sparkles orbiting
        sparkles.forEach((sp, idx) => {
          const spAngle = elapsed * 1.2 + (idx * Math.PI) / 2
          sp.position.x = Math.cos(spAngle) * 1.55
          sp.position.y = Math.sin(spAngle * 1.4) * 0.65
          sp.position.z = Math.sin(spAngle) * 0.8
          sp.rotation.x += 0.04
          sp.rotation.y += 0.05
        })

        // Blink animation
        blinkTimer += delta
        if (blinkTimer > 3.2) {
          isBlinking = true
          leftEye.scale.y = 0.1
          rightEye.scale.y = 0.1
          if (blinkTimer > 3.35) {
            leftEye.scale.y = 1
            rightEye.scale.y = 1
            isBlinking = false
            blinkTimer = 0
          }
        }
      }

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('pointermove', handlePointerMove)
      renderer.dispose()
      bodyGeometry.dispose()
      bodyMaterial.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ringGeo.dispose()
      ringMat1.dispose()
      ringMat2.dispose()
      eyeGeo.dispose()
      eyeMat.dispose()
    }
  }, [size])

  // Click companion for cute reaction
  const handleCompanionClick = () => {
    if (!interactive) return
    const greetings = [
      'آماده‌ای امروز یه کلمه جدید یاد بگیری؟ 🚀',
      'عالی داری پیش میری! استمرار یعنی معجزه ✨',
      'Let’s practice English together! 🎧',
      'آفرین بر همت و پشتکارت! 👏',
      'هر روز ۱۰ دقیقه = تسلط در مکالمه 🎯',
    ]
    const chosen = greetings[Math.floor(Math.random() * greetings.length)]
    setSayText(chosen)
    setCurrentMood('celebrating')

    // Speech audio feedback
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance('Awesome! Keep going!')
      u.lang = 'en-US'
      u.rate = 1.05
      window.speechSynthesis.speak(u)
    }

    setTimeout(() => {
      setSayText('')
      setCurrentMood('curious')
    }, 4000)
  }

  return (
    <div
      className={`mascot-3d-wrapper ${className}`}
      style={{ width: size, height: size, position: 'relative' }}
      onClick={handleCompanionClick}
      title="کلیک کن تا صحبت کنیم!"
    >
      <div
        ref={mountRef}
        className="mascot-canvas-container"
        style={{ width: '100%', height: '100%', cursor: interactive ? 'pointer' : 'default' }}
      />

      {sayText && (
        <div className="mascot-speech-bubble" role="status">
          <span>{sayText}</span>
          <div className="mascot-bubble-arrow" />
        </div>
      )}

      {label && <span className="mascot-caption">{label}</span>}
    </div>
  )
}
