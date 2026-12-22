'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const DESKTOP_VIDEO = '/hero-bg/hero-bg-3-optimized.mp4'
const MOBILE_VIDEO = '/hero-bg/hero-bg-portable-optimized.mp4'
const DESKTOP_POSTER = '/hero-bg/hero-poster.webp'
const MOBILE_POSTER = '/hero-bg/hero-poster-mobile.webp'

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean }
}

export default function HeroVideo() {
  const [videoSource, setVideoSource] = useState<string | null>(null)
  const [poster, setPoster] = useState(DESKTOP_POSTER)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateMedia = () => {
      const mobile = mobileQuery.matches
      const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true
      const allowVideo = !reducedMotionQuery.matches && !saveData

      setPoster(mobile ? MOBILE_POSTER : DESKTOP_POSTER)
      setVideoSource(allowVideo ? (mobile ? MOBILE_VIDEO : DESKTOP_VIDEO) : null)
    }

    updateMedia()
    mobileQuery.addEventListener('change', updateMedia)
    reducedMotionQuery.addEventListener('change', updateMedia)

    return () => {
      mobileQuery.removeEventListener('change', updateMedia)
      reducedMotionQuery.removeEventListener('change', updateMedia)
    }
  }, [])

  return (
    <>
      <div className="fixed inset-0 z-0 bg-black" aria-hidden="true">
        <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      {videoSource && (
        <video
          key={videoSource}
          className="fixed inset-0 z-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={videoSource} type="video/mp4" />
        </video>
      )}
    </>
  )
}
