import { eq } from 'drizzle-orm'
import type { Health } from '../../shared/schemas/health'
import type { Database } from '../db/client'
import { appMeta } from '../db/schema'

export async function getHealth(db: Database): Promise<Health> {
  const [row] = await db
    .select({ value: appMeta.value })
    .from(appMeta)
    .where(eq(appMeta.key, 'schema_version'))
    .limit(1)

  if (!row) {
    throw new Error('schema_version is missing from app_meta')
  }

  return { status: 'ok', db: 'up', schemaVersion: row.value }
}
