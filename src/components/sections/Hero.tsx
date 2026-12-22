'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, Cpu, Globe, Wrench } from 'lucide-react'
import CustomTransition from '../ui/transition'
import CustomLink from '../ui/Link'

const ScrollMouse3D = dynamic(() => import('@/components/three/ScrollMouse3D'), {
  ssr: false,
  loading: () => <div className="h-28 w-24" aria-hidden="true" />,
})

const PILLARS = [
  { icon: Globe, label: 'Sites & applications web' },
  { icon: Cpu, label: 'IoT & automatisation' },
  { icon: Wrench, label: 'Support & montage PC' },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const indicatorRef = useRef<HTMLDivElement>(null)
  const indicatorInView = useInView(indicatorRef, { once: true })

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-screen items-center bg-primary-950/60 px-6 pt-28 pb-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-accent-300 uppercase">
            Wyloz Buisness · Mylowann Wailly · Toulouse
          </p>

          <h1
            id="hero-title"
            className="font-display text-4xl font-bold tracking-tight text-secondary-50 sm:text-5xl lg:text-6xl"
          >
            Développeur web &amp; IoT <span className="text-accent-400">sur mesure</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary-200/80">
            De la vitrine à l&apos;application métier, en passant par la domotique et le support
            informatique : je conçois et développe vos outils de A à Z, avec un interlocuteur
            unique.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <CustomTransition targetId="contact" variant="primary">
              Demander un devis
            </CustomTransition>
            <CustomLink href="/projets" variant="outline">
              Voir mes projets
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CustomLink>
          </div>

          <ul className="mt-10 grid list-none grid-cols-1 gap-3 text-sm text-secondary-200/80 sm:grid-cols-3">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-lg border border-secondary-400/10 bg-secondary-400/[0.03] px-3 py-2.5"
              >
                <Icon className="h-4 w-4 shrink-0 text-accent-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div
        ref={indicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={
          shouldReduceMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-hidden="true"
      >
        <div className="flex flex-col items-center">
          <span className="mb-2 text-xs font-medium tracking-widest text-secondary-300/60 uppercase">
            Défiler
          </span>
          {indicatorInView && <ScrollMouse3D />}
        </div>
      </motion.div>
    </section>
  )
}
