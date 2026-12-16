import 'server-only'
import { createClient } from '@sanity/client'
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { cacheLife } from 'next/cache'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

export const sanityClient =
  projectId && dataset
    ? createClient({
        projectId,
        dataset,
        apiVersion: '2026-12-16',
        perspective: 'published',
        useCdn: true,
      })
    : null

const imageBuilder =
  projectId && dataset ? createImageUrlBuilder({ projectId, dataset }) : null

export async function fetchSanity<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
): Promise<T | null> {
  'use cache'
  cacheLife('minutes')

  if (!sanityClient) return null
  try {
    return await sanityClient.fetch<T>(query, params)
  } catch (error) {
    if (error instanceof TypeError && error.message === 'fetch failed') {
      console.error('Sanity request failed; using the local content fallback.', error)
      return null
    }

    throw error
  }
}

export function sanityImageUrl(source: SanityImageSource, width = 1600): string {
  if (!imageBuilder) {
    throw new Error('Sanity image URLs require NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET.')
  }

  return imageBuilder.image(source).width(width).auto('format').url()
}
