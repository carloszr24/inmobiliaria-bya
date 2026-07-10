import fs from 'fs/promises'
import path from 'path'
import { NextRequest, NextResponse } from 'next/server'
import { createAdminSupabase } from '@/lib/supabase/admin'
import { getAdminTokenFromRequest, verifyAdminSessionToken } from '@/lib/admin-session'
import { optimizePropertyImage } from '@/lib/optimize-image'
import { isSupabaseConfigured } from '@/lib/data-mode'

const BUCKET = 'property-images'
const MAX_BYTES = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const LOCAL_UPLOAD_PREFIX = '/uploads/properties/'

function unauthorized() {
  return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 })
}

function localUploadDir(propertyId: string): string {
  return path.join(process.cwd(), 'public', 'uploads', 'properties', propertyId)
}

function localPublicUrl(propertyId: string, filename: string): string {
  return `${LOCAL_UPLOAD_PREFIX}${propertyId}/${filename}`
}

export async function POST(request: NextRequest) {
  if (!verifyAdminSessionToken(getAdminTokenFromRequest(request))) {
    return unauthorized()
  }

  const propertyId = request.nextUrl.searchParams.get('propertyId')?.trim()
  if (!propertyId) return badRequest('Falta propertyId')

  const form = await request.formData()
  const file = form.get('file')
  if (!(file instanceof File)) return badRequest('Falta file')
  if (!ALLOWED_TYPES.has(file.type)) return badRequest('Tipo no permitido (jpg/png/webp)')
  if (file.size > MAX_BYTES) return badRequest('La imagen supera 5MB')

  const originalBuffer = Buffer.from(await file.arrayBuffer())
  const optimized = await optimizePropertyImage(originalBuffer)
  const filename = `${crypto.randomUUID()}.${optimized.ext}`

  if (isSupabaseConfigured()) {
    const objectPath = `properties/${propertyId}/${filename}`
    const supabase = createAdminSupabase()
    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(objectPath, optimized.data, { contentType: optimized.contentType, upsert: false })

    if (upErr) {
      return NextResponse.json({ error: upErr.message }, { status: 500 })
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath)
    return NextResponse.json({ url: data.publicUrl, path: objectPath })
  }

  const dir = localUploadDir(propertyId)
  await fs.mkdir(dir, { recursive: true })
  const filePath = path.join(dir, filename)
  await fs.writeFile(filePath, optimized.data)

  const objectPath = `properties/${propertyId}/${filename}`
  return NextResponse.json({
    url: localPublicUrl(propertyId, filename),
    path: objectPath,
  })
}

export async function DELETE(request: NextRequest) {
  if (!verifyAdminSessionToken(getAdminTokenFromRequest(request))) {
    return unauthorized()
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    body = null
  }

  const pathValue = (body as { path?: string } | null)?.path?.trim()
  if (!pathValue) return badRequest('Falta path')

  if (isSupabaseConfigured()) {
    const supabase = createAdminSupabase()
    const { error } = await supabase.storage.from(BUCKET).remove([pathValue])
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    return NextResponse.json({ ok: true })
  }

  const filePath = path.join(process.cwd(), 'public', 'uploads', pathValue)
  if (!filePath.includes(path.join(process.cwd(), 'public', 'uploads'))) {
    return badRequest('Ruta no valida')
  }

  try {
    await fs.unlink(filePath)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      return NextResponse.json({ error: 'No se pudo eliminar la imagen' }, { status: 500 })
    }
  }

  return NextResponse.json({ ok: true })
}
