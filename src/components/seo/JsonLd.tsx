interface JsonLdProps {
  data: Record<string, unknown>
}

/** Balise JSON-LD échappée pour éviter toute fermeture de script prématurée. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
