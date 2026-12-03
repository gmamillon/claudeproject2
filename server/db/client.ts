import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

export function createDb(url: string) {
  return drizzle(postgres(url, { max: 5, connect_timeout: 5 }), { schema })
}

export type Database = ReturnType<typeof createDb>
