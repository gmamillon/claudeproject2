import { pgTable, text } from 'drizzle-orm/pg-core'

// Infrastructure key/value table. Product tables arrive with later PRs.
export const appMeta = pgTable('app_meta', {
  key: text('key').primaryKey(),
  value: text('value').notNull()
})
