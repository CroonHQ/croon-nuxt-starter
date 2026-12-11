import type { H3Event } from 'h3'

/**
 * Reads Croon's Content API from the server, so the token never reaches
 * browsers. Pages call the site's own `/api/…` routes, which call this.
 */
export function croonFetch<T>(
  event: H3Event,
  path: string,
  query: Record<string, string | number> = {},
): Promise<T> {
  const { croonUrl, croonContentToken } = useRuntimeConfig(event)

  return $fetch<T>(`${croonUrl}/api/content/${path}`, {
    query,
    headers: { Authorization: `Bearer ${croonContentToken}` },
  })
}
