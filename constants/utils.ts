/**
 * Optimizes Unsplash image URLs by adding resizing and quality parameters.
 * @param url The original Unsplash URL
 * @param width The desired width (default 400)
 * @param quality The desired quality (default 80)
 * @returns Optimized URL
 */
export const optimizeImageUrl = (url: string, width = 400, quality = 80): string => {
  if (!url || !url.includes('unsplash.com')) return url;
  
  // Remove existing query params if any
  const baseUrl = url.split('?')[0];
  
  // Add optimization parameters
  // auto=format: automatically choose the best format (like WebP)
  // fit=crop: crop to the requested dimensions
  // w: width
  // q: quality
  return `${baseUrl}?auto=format&fit=crop&w=${width}&q=${quality}`;
};

/**
 * Blurhash for placeholders while images load.
 */
export const BLUR_HASH = 'LEHV6nWB2yk8pyo0adRjCQndcBj[';
