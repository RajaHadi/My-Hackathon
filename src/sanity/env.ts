export const apiVersion = '2025-01-18'

export const token = process.env.SANITY_API_TOKEN

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET',
  'production'
)

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID',
  'placeholder'
)

function assertValue<T>(v: T | undefined, errorMessage: string, fallback: T): T {
  if (v === undefined) {
    console.warn(
      `[sanity] ${errorMessage} Falling back to "${fallback}". Add your Sanity env vars to load real content.`
    )
    return fallback
  }

  return v
}
