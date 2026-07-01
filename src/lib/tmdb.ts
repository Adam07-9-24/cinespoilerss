const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

export function getTmdbImageUrl(
  path: string | null | undefined,
  size?: string
) {
  if (!path || !IMAGE_BASE_URL) {
    return null;
  }

  const baseUrl = size
    ? IMAGE_BASE_URL.replace(/\/[^/]+$/, `/${size}`)
    : IMAGE_BASE_URL;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${baseUrl}${normalizedPath}`;
}
