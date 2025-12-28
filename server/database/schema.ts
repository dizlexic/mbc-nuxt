import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const signups = sqliteTable('signups', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  interest: text('interest').notNull(),
  message: text('message'),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date())
})
