import 'server-only'

import fs from 'fs/promises'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data', 'local')

export function isLocalWritable(): boolean {
  return !process.env.VERCEL
}

export async function readJsonFile<T>(filename: string, defaultValue: T): Promise<T> {
  const filePath = path.join(DATA_DIR, filename)
  try {
    const raw = await fs.readFile(filePath, 'utf8')
    return JSON.parse(raw) as T
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    if (isLocalWritable()) {
      await writeJsonFile(filename, defaultValue)
    }
    return defaultValue
  }
}

export async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  if (!isLocalWritable()) {
    throw new Error('El almacenamiento local no es editable en Vercel. Configura Supabase para persistir cambios.')
  }
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8')
}
