import { createDb, type Database } from '../db/client'

let db: Database | undefined

export function useDb(): Database {
  if (!db) {
    const { databaseUrl } = useRuntimeConfig()
    if (!databaseUrl) {
      throw new Error('DATABASE_URL is not configured')
    }
    db = createDb(databaseUrl)
  }
  return db
}
