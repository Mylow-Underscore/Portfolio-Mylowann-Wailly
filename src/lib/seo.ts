import type { Metadata } from 'next'

export const SITE_URL = (process.env.SITE_URL || 'https://wailly-mylowann.fr').replace(/\/$/, '')
export const SITE_NAME = 'Wyloz Buisness'
export const DEFAULT_DESCRIPTION =
  'Wyloz Buisness — Mylowann Wailly, développeur web et informaticien freelance : sites et applications web, IoT, support informatique et montage PC sur mesure.'

const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Wyloz Buisness — développement web, IoT et informatique',
}

interface BuildMetadataInput {
  title: string
  description?: string
  path: string
  image?: string | typeof DEFAULT_OG_IMAGE
}

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image = DEFAULT_OG_IMAGE,
}: BuildMetadataInput): Metadata {
  const ogImage = typeof image === 'string' ? { url: image, alt: title } : image
  const fullTitle = `${title} | ${SITE_NAME}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'fr_FR',
      url: path,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  }
}
