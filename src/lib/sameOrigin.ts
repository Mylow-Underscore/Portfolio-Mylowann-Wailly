interface RequestOriginHeaders {
  origin: string | null
  host: string | null
  secFetchSite: string | null
}

/** Refuse les POST déclenchés par un autre site (protection CSRF simple). */
export function isSameOrigin({ origin, host, secFetchSite }: RequestOriginHeaders): boolean {
  if (origin) {
    try {
      return new URL(origin).host === host
    } catch {
      return false
    }
  }

  return !secFetchSite || secFetchSite === 'same-origin' || secFetchSite === 'none'
}
