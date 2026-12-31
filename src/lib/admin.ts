import { propertyTypes, type PropertyType } from './content'

export type QuoteStatus = 'new' | 'contacted' | 'quoted' | 'approved' | 'rejected' | 'completed'

export type Quote = {
  id: string
  name: string
  phone: string
  email: string | null
  neighborhood: string
  city: string
  service_type: string
  property_type: string
  quantity: string | null
  message: string | null
  status: QuoteStatus
  admin_notes: string | null
  created_at: string
}

/** In the order a request normally goes through. */
export const statuses: { value: QuoteStatus; label: string; badge: string }[] = [
  { value: 'new', label: 'Novo', badge: 'badge-new' },
  { value: 'contacted', label: 'Contactado', badge: 'badge-contacted' },
  { value: 'quoted', label: 'Orçamentado', badge: 'badge-quoted' },
  { value: 'approved', label: 'Aprovado', badge: 'badge-approved' },
  { value: 'completed', label: 'Concluído', badge: 'badge-completed' },
  { value: 'rejected', label: 'Recusado', badge: 'badge-rejected' },
]

export const cityLabels: Record<string, string> = { matola: 'Matola', maputo: 'Maputo', other: 'Outra cidade' }

export const propertyLabel = (value: string) => propertyTypes[value as PropertyType]?.pt ?? value

export const formatDate = (value: string) =>
  new Date(value).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

/** "Machava, Matola" already names the city; "Machava" alone does not. */
export function placeLabel({ neighborhood, city }: Pick<Quote, 'neighborhood' | 'city'>): string {
  const label = cityLabels[city]
  return !label || city === 'other' || neighborhood.toLowerCase().includes(label.toLowerCase()) ? neighborhood : `${neighborhood}, ${label}`
}

/** Mozambican numbers are often written without the country code. */
export function internationalPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '').replace(/^00/, '')
  return digits.length === 9 && digits.startsWith('8') ? `258${digits}` : digits
}

/** Makes the public pages show the change at once. If it fails they still update by themselves within five minutes. */
export async function refreshSite() {
  await fetch('/api/revalidate', { method: 'POST' }).catch(() => undefined)
}

/** What to tell the person when a save is refused. */
export function saveErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code
  if (code === '23505') return 'Já existe um registo com este nome. Mude o nome e guarde outra vez.'
  if (code === '42501' || code === 'PGRST116') return 'A sua conta não tem permissão para guardar, ou o registo já foi apagado. Actualize a página e entre outra vez.'
  return 'Não foi possível guardar. O que escreveu continua aqui: verifique a ligação à internet e tente outra vez.'
}

const MAX_SIDE = 1600
export type PhotoBucket = 'service-images' | 'project-images' | 'product-images' | 'site-images'

/**
 * Uploads a photograph and returns its public address. It is first redrawn at 1600 px, which makes phone pictures
 * quick to send and removes the GPS position they carry.
 */
export async function uploadPhoto(file: File, bucket: PhotoBucket, logo = false): Promise<string> {
  const picture = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => {
    throw new Error(`"${file.name}" não abriu como fotografia. Use um ficheiro JPG, PNG ou WebP.`)
  })
  const scale = Math.min(1, (logo ? 600 : MAX_SIDE) / Math.max(picture.width, picture.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(picture.width * scale)
  canvas.height = Math.round(picture.height * scale)
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Este navegador não conseguiu preparar a fotografia. Tente noutro navegador.')
  if (!logo) {
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
  }
  context.drawImage(picture, 0, 0, canvas.width, canvas.height)
  picture.close()
  const type = logo ? 'image/png' : 'image/jpeg'
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.86))
  if (!blob) throw new Error(`Não foi possível preparar "${file.name}".`)

  const { createBrowserSupabaseClient } = await import('./supabase')
  const storage = createBrowserSupabaseClient().storage.from(bucket)
  const path = `${crypto.randomUUID()}.${logo ? 'png' : 'jpg'}`
  const { error } = await storage.upload(path, blob, { contentType: type, cacheControl: '31536000' })
  if (error) throw new Error(`"${file.name}" não foi enviada. Verifique a ligação à internet e tente outra vez.`)
  return storage.getPublicUrl(path).data.publicUrl
}

/** Deletes photographs that no record uses any more. Addresses from elsewhere are ignored. */
export async function deletePhotos(addresses: string[], bucket: PhotoBucket) {
  const marker = `/storage/v1/object/public/${bucket}/`
  const paths = addresses.filter((address) => address.includes(marker)).map((address) => address.split(marker)[1])
  if (!paths.length) return
  const { createBrowserSupabaseClient } = await import('./supabase')
  await createBrowserSupabaseClient().storage.from(bucket).remove(paths)
}
