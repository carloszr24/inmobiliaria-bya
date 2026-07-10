import 'server-only'

import { createAdminSupabase } from '@/lib/supabase/admin'
import { isLocalMode } from '@/lib/data-mode'
import {
  isArchivedFlag,
  MAX_FEATURED_ON_HOME,
  slugifyTitle,
  sortRowsByDisplayOrder,
  wouldExceedFeaturedHomeLimit,
  type PropertyInsert,
  type PropertyRow,
} from '@/lib/property-db-types'

export {
  bodyToInsert,
  isArchivedFlag,
  isFeaturedFlag,
  MAX_FEATURED_ON_HOME,
  MAX_PROPERTY_IMAGES,
  rowsToProperties,
  rowToProperty,
  slugifyTitle,
  sortRowsByDisplayOrder,
  wouldExceedFeaturedHomeLimit,
  type PropertyInsert,
  type PropertyRow,
} from '@/lib/property-db-types'

export { isLocalMode, isSupabaseConfigured } from '@/lib/data-mode'

async function localStore() {
  return import('@/lib/property-local')
}

async function uniquePropertyId(base: string): Promise<string> {
  if (isLocalMode()) {
    const { listLocalPropertyRows } = await localStore()
    const rows = await listLocalPropertyRows()
    let candidate = base
    let n = 2
    while (rows.some((row) => row.id === candidate)) {
      candidate = `${base}-${n}`
      n += 1
    }
    return candidate
  }
  const supabase = createAdminSupabase()
  let candidate = base
  let n = 2
  while (true) {
    const { data } = await supabase.from('properties').select('id').eq('id', candidate).maybeSingle()
    if (!data) return candidate
    candidate = `${base}-${n}`
    n += 1
  }
}

export async function listFeaturedPropertyRows(): Promise<PropertyRow[]> {
  if (isLocalMode()) {
    const { listLocalFeaturedPropertyRows } = await localStore()
    return listLocalFeaturedPropertyRows()
  }
  const supabase = createAdminSupabase()
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: true })
    .limit(MAX_FEATURED_ON_HOME + 10)
  if (error) throw new Error(error.message)
  return sortRowsByDisplayOrder((data ?? []) as PropertyRow[])
    .filter((row) => !isArchivedFlag(row.archived))
    .slice(0, MAX_FEATURED_ON_HOME)
}

export async function listPropertyRows(): Promise<PropertyRow[]> {
  if (isLocalMode()) {
    const { listLocalPropertyRows } = await localStore()
    return listLocalPropertyRows()
  }
  const supabase = createAdminSupabase()
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return sortRowsByDisplayOrder((data ?? []) as PropertyRow[])
}

export async function getPropertyRowById(id: string): Promise<PropertyRow | null> {
  if (isLocalMode()) {
    const { getLocalPropertyRowById } = await localStore()
    return getLocalPropertyRowById(id)
  }
  const supabase = createAdminSupabase()
  const { data, error } = await supabase.from('properties').select('*').eq('id', id).maybeSingle()
  if (error) throw new Error(error.message)
  return (data as PropertyRow | null) ?? null
}

async function nextSortOrder(): Promise<number | undefined> {
  if (isLocalMode()) {
    const { listLocalPropertyRows } = await localStore()
    const rows = await listLocalPropertyRows()
    const max = rows.reduce((acc, row) => Math.max(acc, row.sort_order ?? 0), -1)
    return max + 1
  }
  const supabase = createAdminSupabase()
  const { data, error } = await supabase
    .from('properties')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) {
    if (/sort_order/i.test(error.message)) return undefined
    throw new Error(error.message)
  }
  return ((data as { sort_order?: number } | null)?.sort_order ?? -1) + 1
}

export async function createPropertyRow(insert: PropertyInsert, titleForSlug: string): Promise<PropertyRow> {
  if (isLocalMode()) {
    const { createLocalPropertyRow } = await localStore()
    return createLocalPropertyRow(insert, titleForSlug)
  }
  const supabase = createAdminSupabase()
  const id = await uniquePropertyId(slugifyTitle(titleForSlug))
  const sort_order = await nextSortOrder()
  const payload = sort_order != null ? { ...insert, id, sort_order } : { ...insert, id }
  const { data, error } = await supabase
    .from('properties')
    .insert(payload)
    .select('*')
    .single()
  if (error) throw new Error(error.message)
  return data as PropertyRow
}

export async function updatePropertyRow(id: string, insert: PropertyInsert): Promise<PropertyRow> {
  if (isLocalMode()) {
    const { updateLocalPropertyRow } = await localStore()
    return updateLocalPropertyRow(id, insert)
  }
  const supabase = createAdminSupabase()
  const { data, error } = await supabase
    .from('properties')
    .update({ ...insert, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select('*')
    .single()
  if (error) throw new Error(error.message)
  return data as PropertyRow
}

export async function deletePropertyRow(id: string): Promise<void> {
  if (isLocalMode()) {
    const { deleteLocalPropertyRow } = await localStore()
    return deleteLocalPropertyRow(id)
  }
  const supabase = createAdminSupabase()
  const { error } = await supabase.from('properties').delete().eq('id', id)
  if (error) throw new Error(error.message)
}

export async function updatePropertySortOrders(ids: string[]): Promise<void> {
  if (isLocalMode()) {
    const { updateLocalPropertySortOrders } = await localStore()
    return updateLocalPropertySortOrders(ids)
  }
  const supabase = createAdminSupabase()
  const updates = ids.map((id, index) =>
    supabase.from('properties').update({ sort_order: index, updated_at: new Date().toISOString() }).eq('id', id)
  )
  const results = await Promise.all(updates)
  const failed = results.find((result) => result.error)
  if (failed?.error) {
    if (/sort_order/i.test(failed.error.message)) {
      throw new Error('La columna sort_order no existe en Supabase. Ejecuta la migración SQL de orden.')
    }
    throw new Error(failed.error.message)
  }
}

export async function setPropertyArchived(id: string, archived: boolean): Promise<PropertyRow> {
  if (isLocalMode()) {
    const { setLocalPropertyArchived } = await localStore()
    return setLocalPropertyArchived(id, archived)
  }
  const supabase = createAdminSupabase()
  const update: { archived: boolean; featured?: boolean; updated_at: string } = {
    archived,
    updated_at: new Date().toISOString(),
  }
  if (archived) update.featured = false

  const { data, error } = await supabase
    .from('properties')
    .update(update)
    .eq('id', id)
    .select('*')
    .single()
  if (error) {
    if (/archived/i.test(error.message)) {
      throw new Error('La columna archived no existe en Supabase. Ejecuta la migración SQL de archivado.')
    }
    throw new Error(error.message)
  }
  return data as PropertyRow
}

export async function assertFeaturedHomeLimit(
  wantFeatured: boolean,
  editingPropertyId: string | null
): Promise<string | null> {
  if (!wantFeatured) return null
  const rows = await listPropertyRows()
  const activeRows = rows.filter((row) => !isArchivedFlag(row.archived))
  if (wouldExceedFeaturedHomeLimit(activeRows, { wantFeatured, editingPropertyId })) {
    return `Solo puedes tener ${MAX_FEATURED_ON_HOME} destacadas en la home. Quita la marca en otra propiedad primero.`
  }
  return null
}
