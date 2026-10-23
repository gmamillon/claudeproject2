import { describe, expect, it } from 'vitest'
import type { Database } from '../server/db/client'
import { getHealth } from '../server/services/health'

function fakeDb(rows: { value: string }[]): Database {
  const query = {
    from: () => query,
    where: () => query,
    limit: () => Promise.resolve(rows)
  }
  return { select: () => query } as unknown as Database
}

describe('getHealth', () => {
  it('returns the schema version read from app_meta', async () => {
    await expect(getHealth(fakeDb([{ value: '1' }]))).resolves.toEqual({
      status: 'ok',
      db: 'up',
      schemaVersion: '1'
    })
  })

  it('fails when schema_version is missing', async () => {
    await expect(getHealth(fakeDb([]))).rejects.toThrow('schema_version')
  })
})
