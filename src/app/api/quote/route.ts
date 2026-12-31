import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createAnonymousSupabaseClient } from '@/lib/supabase-server'

export const runtime = 'nodejs'

const MAX_BODY_BYTES = 16 * 1024

const quoteSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(9).max(24).regex(/^[+0-9\s()-]+$/, 'Número de telefone inválido').refine((value) => value.replace(/\D/g, '').length >= 9),
  neighborhood: z.string().trim().min(2).max(120),
  city: z.enum(['matola', 'maputo', 'other']).optional(),
  serviceType: z.string().trim().min(1).max(60).regex(/^[a-z0-9-]+$/i),
  propertyType: z.enum(['house', 'shop', 'office', 'warehouse', 'condominium', 'institution', 'other']),
  message: z.string().trim().max(2000).optional().default(''),
})

function cityFrom(text: string): 'matola' | 'maputo' | 'other' {
  const value = text.toLowerCase()
  if (value.includes('maputo')) return 'maputo'
  if (value.includes('matola')) return 'matola'
  return 'other'
}

async function readLimitedBody(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array()
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const body = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }
  return body
}

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store, max-age=0' },
  })
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return json({ error: 'O pedido é demasiado grande.' }, 413)
  }

  // Browser submissions must be same-origin. Non-browser clients without Origin are still
  // validated by the schema and must be protected by deployment-level abuse controls.
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      // Behind a proxy the server only knows its internal address, so the public host is read from the headers.
      const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
      if (new URL(origin).host !== host) {
        return json({ error: 'Origem do pedido não autorizada.' }, 403)
      }
    } catch {
      return json({ error: 'Origem do pedido inválida.' }, 403)
    }
  }

  try {
    const contentType = request.headers.get('content-type') || ''
    const bodyBytes = await readLimitedBody(request, MAX_BODY_BYTES)
    if (!bodyBytes) return json({ error: 'O pedido é demasiado grande.' }, 413)

    const boundedRequest = new Request(request.url, {
      method: 'POST',
      headers: request.headers,
      body: bodyBytes as unknown as BodyInit,
    })
    let raw: Record<string, unknown>

    if (contentType.includes('application/json')) {
      const parsedBody: unknown = await boundedRequest.json()
      if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
        return json({ error: 'O conteúdo enviado não é válido.' }, 400)
      }
      raw = parsedBody as Record<string, unknown>
    } else if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
      raw = Object.fromEntries(await boundedRequest.formData())
    } else {
      return json({ error: 'Formato de pedido não suportado.' }, 415)
    }

    // A populated honeypot is silently discarded to avoid teaching bots the filter.
    if (typeof raw.companyWebsite === 'string' && raw.companyWebsite.trim()) return json({ success: true })

    const parsed = quoteSchema.safeParse({
      ...raw,
      city: raw.city || cityFrom(String(raw.neighborhood || '')),
    })

    if (!parsed.success) {
      return json({ error: 'Verifique os campos e tente novamente.', fields: parsed.error.flatten().fieldErrors }, 400)
    }

    const validated = parsed.data

    const supabase = createAnonymousSupabaseClient()
    const { error } = await supabase.from('quotes').insert({
      name: validated.name,
      phone: validated.phone,
      email: null,
      neighborhood: validated.neighborhood,
      city: validated.city,
      service_type: validated.serviceType,
      property_type: validated.propertyType,
      quantity: null,
      message: validated.message || null,
    })

    if (error) {
      // Keep database details in server logs; never return internal information to visitors.
      console.error('Quote submission failed:', error.code || 'unknown database error')
      return json({ error: 'Não foi possível guardar o pedido. Tente novamente.' }, 500)
    }

    return json({ success: true }, 201)
  } catch (error) {
    if (error instanceof SyntaxError) return json({ error: 'O conteúdo enviado não é válido.' }, 400)
    console.error('Quote API failed:', error instanceof Error ? error.message : 'unknown error')
    return json({ error: 'Ocorreu um erro interno. Tente novamente.' }, 500)
  }
}
