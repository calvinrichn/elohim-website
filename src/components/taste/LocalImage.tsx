import Image, { type ImageProps } from 'next/image'

const RESPONSIVE_SIZES = '(max-width: 1023px) 100vw, 50vw'

/** Optimized local photography with a useful responsive source set by default. */
export function LocalImage({ alt, sizes = RESPONSIVE_SIZES, ...props }: ImageProps) {
  return <Image {...props} alt={alt} sizes={sizes} />
}
