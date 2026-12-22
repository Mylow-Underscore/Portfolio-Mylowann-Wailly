'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { useInView } from 'motion/react'

const Satellite3D = dynamic(() => import('@/components/three/Satellite3D'), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
})

export default function LazySatellite3D() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '200px' })

  return (
    <div ref={ref} className="h-full w-full">
      {isInView && <Satellite3D />}
    </div>
  )
}
