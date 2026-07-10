import 'server-only'

import { DEMO_PROPERTIES } from '@/data/properties'
import { readJsonFile, writeJsonFile } from '@/lib/local-store'
import type { Property } from '@/types'
import type { PropertyInsert, PropertyRow } from '@/lib/property-db-types'
import {
  isArchivedFlag,
  isFeaturedFlag,
  MAX_FEATURED_ON_HOME,
  slugifyTitle,
  sortRowsByDisplayOrder,
} from '@/lib/property-db-types'

const PROPERTIES_FILE = 'properties.json'

function propertyToRow(property: Property): PropertyRow {
  return {
    id: property.id,
    title: property.title,
    price: property.price,
    location: property.location,
    province: property.province ?? null,
    type: property.type,
    operation: property.operation ?? 'venta',
    status: property.status,
    description: property.description,
    images: property.images,
    fotocasa_url: property.fotocasaUrl ?? null,
    bedrooms: property.bedrooms ?? null,
    bathrooms: property.bathrooms ?? null,
    sq_meters: property.sqMeters ?? null,
    availability: property.availability ?? null,
    hot_water: property.hotWater ?? null,
    heating: property.heating ?? null,
    condition: property.condition ?? null,
    property_age: property.propertyAge ?? null,
    floor: property.floor ?? null,
    garage: property.garage ?? null,
    elevator: property.elevator ?? null,
    furnished: property.furnished ?? null,
    extras: property.extras ?? [],
    energy_rating: property.energyRating ?? null,
    energy_value: property.energyValue ?? null,
    emissions_rating: property.emissionsRating ?? null,
    emissions_value: property.emissionsValue ?? null,
    featured: property.featured,
    archived: property.archived ?? false,
    sort_order: property.sortOrder ?? 0,
    created_at: property.createdAt.toISOString(),
    updated_at: property.updatedAt.toISOString(),
  }
}

function seedRows(): PropertyRow[] {
  return DEMO_PROPERTIES.map(propertyToRow)
}

async function readRows(): Promise<PropertyRow[]> {
  return readJsonFile(PROPERTIES_FILE, seedRows())
}

async function writeRows(rows: PropertyRow[]): Promise<void> {
  await writeJsonFile(PROPERTIES_FILE, rows)
}

function uniquePropertyId(rows: PropertyRow[], base: string): string {
  let candidate = base
  let n = 2
  while (rows.some((row) => row.id === candidate)) {
    candidate = `${base}-${n}`
    n += 1
  }
  return candidate
}

function nextSortOrder(rows: PropertyRow[]): number {
  const max = rows.reduce((acc, row) => Math.max(acc, row.sort_order ?? 0), -1)
  return max + 1
}

export async function listLocalPropertyRows(): Promise<PropertyRow[]> {
  const rows = await readRows()
  return sortRowsByDisplayOrder(rows)
}

export async function listLocalFeaturedPropertyRows(): Promise<PropertyRow[]> {
  const rows = await listLocalPropertyRows()
  return rows
    .filter((row) => isFeaturedFlag(row.featured) && !isArchivedFlag(row.archived))
    .slice(0, MAX_FEATURED_ON_HOME)
}

export async function getLocalPropertyRowById(id: string): Promise<PropertyRow | null> {
  const rows = await readRows()
  return rows.find((row) => row.id === id) ?? null
}

export async function createLocalPropertyRow(insert: PropertyInsert, titleForSlug: string): Promise<PropertyRow> {
  const rows = await readRows()
  const now = new Date().toISOString()
  const row: PropertyRow = {
    id: uniquePropertyId(rows, slugifyTitle(titleForSlug)),
    ...insert,
    sort_order: insert.sort_order ?? nextSortOrder(rows),
    created_at: now,
    updated_at: now,
  }
  rows.push(row)
  await writeRows(rows)
  return row
}

export async function updateLocalPropertyRow(id: string, insert: PropertyInsert): Promise<PropertyRow> {
  const rows = await readRows()
  const index = rows.findIndex((row) => row.id === id)
  if (index < 0) throw new Error('Propiedad no encontrada')
  const updated: PropertyRow = {
    ...rows[index],
    ...insert,
    id,
    updated_at: new Date().toISOString(),
  }
  rows[index] = updated
  await writeRows(rows)
  return updated
}

export async function deleteLocalPropertyRow(id: string): Promise<void> {
  const rows = await readRows()
  const next = rows.filter((row) => row.id !== id)
  if (next.length === rows.length) throw new Error('Propiedad no encontrada')
  await writeRows(next)
}

export async function updateLocalPropertySortOrders(ids: string[]): Promise<void> {
  const rows = await readRows()
  const byId = new Map(rows.map((row) => [row.id, row]))
  ids.forEach((id, index) => {
    const row = byId.get(id)
    if (row) {
      row.sort_order = index
      row.updated_at = new Date().toISOString()
    }
  })
  await writeRows(rows)
}

export async function setLocalPropertyArchived(id: string, archived: boolean): Promise<PropertyRow> {
  const rows = await readRows()
  const index = rows.findIndex((row) => row.id === id)
  if (index < 0) throw new Error('Propiedad no encontrada')
  rows[index] = {
    ...rows[index],
    archived,
    featured: archived ? false : rows[index].featured,
    updated_at: new Date().toISOString(),
  }
  await writeRows(rows)
  return rows[index]
}
