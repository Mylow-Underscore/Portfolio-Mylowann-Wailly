'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowBigDownDash } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

type ThreeNamespace = typeof import('three')
type LoadStatus = 'loading' | 'ready' | 'error'

function createScrollMouse(THREE: ThreeNamespace) {
  const group = new THREE.Group()
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xdbe7f3,
    metalness: 0.65,
    roughness: 0.28,
  })
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    metalness: 0.55,
    roughness: 0.4,
  })
  const accentMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    emissive: 0x7c4a03,
    emissiveIntensity: 0.65,
    metalness: 0.7,
    roughness: 0.25,
  })

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.85, 1.1, 8, 24), bodyMaterial)
  body.scale.z = 0.68
  body.position.y = 0.35
  group.add(body)

  const separator = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.75, 0.035), darkMaterial)
  separator.position.set(0, 0.92, 0.6)
  group.add(separator)

  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.34, 20), accentMaterial)
  wheel.rotation.z = Math.PI / 2
  wheel.position.set(0, 0.9, 0.67)
  group.add(wheel)

  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.025, 8, 24), darkMaterial)
  wheelRing.position.set(0, 0.9, 0.68)
  group.add(wheelRing)

  const arrowShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.65, 12), accentMaterial)
  arrowShaft.position.y = -1.25
  group.add(arrowShaft)

  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.55, 20), accentMaterial)
  arrowHead.rotation.z = Math.PI
  arrowHead.position.y = -1.85
  group.add(arrowHead)

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.025, 8, 48), accentMaterial)
  baseRing.rotation.x = Math.PI / 2
  baseRing.position.y = -0.82
  baseRing.scale.y = 0.45
  group.add(baseRing)

  group.rotation.set(0.08, -0.28, -0.08)
  return group
}

export default function ScrollMouse3D() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<LoadStatus>('loading')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container || reducedMotion) return

    let disposed = false
    let started = false
    let cleanup = () => {}

    const initialize = async () => {
      try {
        const THREE = await import('three')
        if (disposed) return

        const scene = new THREE.Scene()
        const camera = new THREE.OrthographicCamera(-2, 2, 2.3, -2.3, 0.1, 100)
        camera.position.set(4, 2.5, 6)
        camera.lookAt(0, -0.25, 0)

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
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

        scene.add(new THREE.HemisphereLight(0xffffff, 0x111827, 1.7))
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4)
        keyLight.position.set(4, 6, 5)
        scene.add(keyLight)
        const accentLight = new THREE.PointLight(0xd4af37, 12, 12)
        accentLight.position.set(-3, 1, 3)
        scene.add(accentLight)
        scene.add(createScrollMouse(THREE))

        const resize = () => {
          const width = Math.max(container.clientWidth, 1)
          const height = Math.max(container.clientHeight, 1)
          const aspect = width / height
          camera.left = -2.3 * aspect
          camera.right = 2.3 * aspect
          camera.updateProjectionMatrix()
          renderer.setSize(width, height, false)
          renderer.render(scene, camera)
        }
        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(container)
        resize()

        cleanup = () => {
          resizeObserver.disconnect()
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

        renderer.render(scene, camera)
        setStatus('ready')
      } catch {
        if (!disposed) setStatus('error')
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          void initialize()
        }
      },
      { rootMargin: '150px' }
    )
    observer.observe(container)

    return () => {
      disposed = true
      observer.disconnect()
      cleanup()
    }
  }, [reducedMotion])

  return (
    <div className="relative h-28 w-24">
      {status !== 'ready' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <ArrowBigDownDash size={28} aria-label="Faire défiler vers le bas" />
        </div>
      )}
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{ visibility: status === 'ready' ? 'visible' : 'hidden' }}
        role="img"
        aria-label="Souris d’ordinateur 3D avec molette lumineuse et flèche vers le bas"
      />
    </div>
  )
}
