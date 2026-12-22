'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

type ThreeNamespace = typeof import('three')
type PlaybackMode = 'auto' | 'playing' | 'paused'
type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'

function createSatellite(THREE: ThreeNamespace) {
  const satellite = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.85,
    roughness: 0.25,
  })
  const silver = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.8,
    roughness: 0.3,
  })
  const darkMetal = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    metalness: 0.75,
    roughness: 0.35,
  })
  const solarBlue = new THREE.MeshStandardMaterial({
    color: 0x123a73,
    metalness: 0.45,
    roughness: 0.3,
    emissive: 0x071a38,
    emissiveIntensity: 0.35,
  })
  const white = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.25,
    roughness: 0.45,
    side: THREE.DoubleSide,
  })
  const beaconMaterial = new THREE.MeshBasicMaterial({ color: 0xff66c4 })

  const box = (
    width: number,
    height: number,
    depth: number,
    material: import('three').Material,
    x = 0,
    y = 0,
    z = 0
  ) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material)
    mesh.position.set(x, y, z)
    return mesh
  }

  satellite.add(box(1.5, 1.2, 1.4, darkMetal))
  satellite.add(box(1.56, 0.08, 1.46, gold, 0, 0.64, 0))
  satellite.add(box(1.56, 0.08, 1.46, gold, 0, -0.64, 0))
  satellite.add(box(1.2, 0.85, 0.06, gold, 0, 0, 0.73))
  satellite.add(box(0.72, 0.42, 0.04, silver, 0, 0.05, 0.78))

  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.2, 12), silver)
    arm.rotation.z = Math.PI / 2
    arm.position.x = side * 1.15
    satellite.add(arm)

    const panel = new THREE.Group()
    panel.position.x = side * 2.4
    panel.add(box(2.2, 0.08, 1.55, solarBlue))

    for (const z of [-0.78, 0.78]) {
      panel.add(box(2.28, 0.11, 0.055, silver, 0, 0.02, z))
    }
    for (const x of [-1.12, 1.12]) {
      panel.add(box(0.055, 0.11, 1.6, silver, x, 0.02, 0))
    }
    for (let index = -2; index <= 2; index += 1) {
      panel.add(box(0.025, 0.1, 1.5, silver, index * 0.42, 0.035, 0))
    }
    for (const z of [-0.5, 0, 0.5]) {
      panel.add(box(2.15, 0.1, 0.025, silver, 0, 0.035, z))
    }
    satellite.add(panel)
  }

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.55, 12), silver)
  mast.position.y = 0.96
  satellite.add(mast)

  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), beaconMaterial)
  beacon.position.set(0, 1.28, 0)
  satellite.add(beacon)

  const dish = new THREE.Group()
  dish.position.set(0, 0.15, 0.9)
  const dishBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.16, 0.28, 32, 1, true),
    white
  )
  dishBowl.rotation.x = Math.PI / 2
  dish.add(dishBowl)

  const dishRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.025, 8, 32), silver)
  dishRing.position.z = 0.14
  dish.add(dishRing)

  const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.35, 10), darkMetal)
  feed.rotation.x = Math.PI / 2
  feed.position.z = 0.3
  dish.add(feed)
  const feedTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), gold)
  feedTip.position.z = 0.49
  dish.add(feedTip)
  satellite.add(dish)

  for (const x of [-0.4, 0.4]) {
    const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.28, 16), darkMetal)
    thruster.rotation.x = Math.PI / 2
    thruster.position.set(x, -0.28, -0.82)
    satellite.add(thruster)

    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(0.13, 16),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, side: THREE.DoubleSide })
    )
    glow.position.set(x, -0.28, -0.98)
    glow.rotation.y = Math.PI
    satellite.add(glow)
  }

  satellite.rotation.set(0.12, -0.35, 0.08)
  return { satellite, beacon }
}

function createStars(THREE: ThreeNamespace) {
  let seed = 42
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  const positions = new Float32Array(180 * 3)

  for (let index = 0; index < 180; index += 1) {
    positions[index * 3] = (random() - 0.5) * 24
    positions[index * 3 + 1] = (random() - 0.5) * 14
    positions[index * 3 + 2] = -4 - random() * 8
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    })
  )
}

export default function Satellite3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const playingRef = useRef(false)
  const visibleRef = useRef(false)
  const updateAnimationRef = useRef<(() => void) | null>(null)
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>('auto')
  const [status, setStatus] = useState<LoadStatus>('idle')
  const reducedMotion = useReducedMotion()
  const isPlaying =
    playbackMode === 'playing' || (playbackMode === 'auto' && reducedMotion !== true)

  useEffect(() => {
    playingRef.current = isPlaying
    updateAnimationRef.current?.()
  }, [isPlaying])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let started = false
    let cleanup = () => {}

    const initialize = async () => {
      try {
        const THREE = await import('three')
        if (disposed) return

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100)
        camera.position.set(5.8, 3.4, 7.2)
        camera.lookAt(0, 0, 0)

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
        renderer.setClearColor(0x000000, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.1
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        renderer.domElement.setAttribute('aria-hidden', 'true')
        container.appendChild(renderer.domElement)

        scene.add(new THREE.HemisphereLight(0xffffff, 0x111827, 1.5))
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
        keyLight.position.set(4, 6, 6)
        scene.add(keyLight)
        const accentLight = new THREE.PointLight(0xd4af37, 20, 15)
        accentLight.position.set(-4, 2, 3)
        scene.add(accentLight)

        const { satellite, beacon } = createSatellite(THREE)
        scene.add(satellite)
        scene.add(createStars(THREE))

        let frameId: number | null = null
        let lastTime = performance.now()
        let elapsed = 0

        const renderStatic = () => renderer.render(scene, camera)
        const animate = (now: number) => {
          if (disposed) return
          if (!playingRef.current || !visibleRef.current || document.hidden) {
            frameId = null
            return
          }

          const delta = Math.min((now - lastTime) / 1000, 0.05)
          lastTime = now
          elapsed += delta
          satellite.rotation.y += delta * 0.35
          satellite.position.y = Math.sin(elapsed * 0.8) * 0.12
          satellite.rotation.z = 0.08 + Math.sin(elapsed * 0.5) * 0.03
          beacon.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.15)
          renderer.render(scene, camera)
          frameId = requestAnimationFrame(animate)
        }

        const updateAnimation = () => {
          if (frameId !== null) {
            cancelAnimationFrame(frameId)
            frameId = null
          }

          if (playingRef.current && visibleRef.current && !document.hidden) {
            lastTime = performance.now()
            frameId = requestAnimationFrame(animate)
          } else {
            renderStatic()
          }
        }
        updateAnimationRef.current = updateAnimation

        const resize = () => {
          const width = Math.max(container.clientWidth, 1)
          const height = Math.max(container.clientHeight, 1)
          camera.aspect = width / height
          camera.updateProjectionMatrix()
          renderer.setSize(width, height, false)
          renderStatic()
        }
        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(container)
        resize()

        const onVisibilityChange = () => updateAnimation()
        document.addEventListener('visibilitychange', onVisibilityChange)

        cleanup = () => {
          if (frameId !== null) cancelAnimationFrame(frameId)
          resizeObserver.disconnect()
          document.removeEventListener('visibilitychange', onVisibilityChange)
          scene.traverse((object) => {
            const mesh = object as import('three').Mesh
            if (mesh.geometry) mesh.geometry.dispose()
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((material) => material.dispose())
            } else if (mesh.material) {
              mesh.material.dispose()
            }
          })
          renderer.dispose()
          renderer.forceContextLoss()
          renderer.domElement.remove()
        }

        setStatus('ready')
        updateAnimation()
      } catch {
        if (!disposed) setStatus('error')
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
        if (entry.isIntersecting && !started) {
          started = true
          setStatus('loading')
          void initialize()
        }
        updateAnimationRef.current?.()
      },
      { rootMargin: '250px' }
    )
    observer.observe(container)

    return () => {
      disposed = true
      observer.disconnect()
      updateAnimationRef.current = null
      cleanup()
    }
  }, [])

  return (
    <div className="relative h-full w-full">
      <div
        ref={containerRef}
        className="absolute inset-0"
        role="img"
        aria-label="Satellite 3D métallique avec panneaux solaires et antenne parabolique"
      />

      {status === 'loading' && (
        <p className="text-secondary-200 absolute inset-0 flex items-center justify-center text-sm">
          Chargement du satellite 3D…
        </p>
      )}
      {status === 'error' && (
        <p className="text-secondary-200 absolute inset-0 flex items-center justify-center px-6 text-center text-sm">
          Le satellite 3D nécessite un navigateur compatible WebGL.
        </p>
      )}

      <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
        <p className="text-secondary-200">Solutions techniques sur mesure</p>
        {status === 'ready' && (
          <button
            type="button"
            onClick={() => setPlaybackMode(isPlaying ? 'paused' : 'playing')}
            className="flex min-h-8 shrink-0 items-center gap-2 rounded-lg border border-white/20 bg-black/35 px-3 py-1.5 text-xs text-white backdrop-blur-sm transition-colors hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {isPlaying ? 'Pause' : 'Lecture'}
          </button>
        )}
      </div>
    </div>
  )
}
