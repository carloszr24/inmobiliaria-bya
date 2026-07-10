import 'server-only'

import { readJsonFile, writeJsonFile } from '@/lib/local-store'
import type { LeadRow } from '@/lib/leads'

const LEADS_FILE = 'leads.json'

async function readRows(): Promise<LeadRow[]> {
  return readJsonFile<LeadRow[]>(LEADS_FILE, [])
}

async function writeRows(rows: LeadRow[]): Promise<void> {
  await writeJsonFile(LEADS_FILE, rows)
}

export async function listLocalLeadRows(): Promise<LeadRow[]> {
  const rows = await readRows()
  return [...rows].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}

export async function createLocalLeadRow(
  input: Omit<LeadRow, 'id' | 'created_at' | 'updated_at' | 'first_response_at' | 'last_contact_at' | 'assigned_to'> & {
    first_response_at?: string | null
    last_contact_at?: string | null
    assigned_to?: string | null
  }
): Promise<LeadRow> {
  const rows = await readRows()
  const now = new Date().toISOString()
  const row: LeadRow = {
    id: crypto.randomUUID(),
    full_name: input.full_name,
    email: input.email ?? null,
    phone: input.phone,
    source: input.source,
    intent: input.intent,
    status: input.status,
    priority: input.priority,
    property_ref: input.property_ref ?? null,
    notes: input.notes ?? null,
    sale_timeline: input.sale_timeline ?? null,
    assigned_to: input.assigned_to ?? null,
    first_response_at: input.first_response_at ?? null,
    last_contact_at: input.last_contact_at ?? null,
    created_at: now,
    updated_at: now,
  }
  rows.unshift(row)
  await writeRows(rows)
  return row
}

export async function updateLocalLeadRow(
  id: string,
  updates: Partial<Pick<LeadRow, 'status' | 'priority' | 'notes' | 'assigned_to' | 'first_response_at' | 'last_contact_at' | 'updated_at'>>
): Promise<LeadRow> {
  const rows = await readRows()
  const index = rows.findIndex((row) => row.id === id)
  if (index < 0) throw new Error('Lead no encontrado')
  rows[index] = {
    ...rows[index],
    ...updates,
    updated_at: updates.updated_at ?? new Date().toISOString(),
  }
  await writeRows(rows)
  return rows[index]
}

export async function deleteLocalLeadRow(id: string): Promise<void> {
  const rows = await readRows()
  const next = rows.filter((row) => row.id !== id)
  if (next.length === rows.length) throw new Error('Lead no encontrado')
  await writeRows(next)
}
