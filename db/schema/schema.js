// db/schema/schema.js
import { mysqlTable, int, varchar } from 'drizzle-orm/mysql-core';

// definisi tabel "books"
export const books = mysqlTable('books', {
  id: int('id').primaryKey().notNull(),    // kolom id, primary key
  name: varchar('name', { length: 255 }),  // kolom name
  author: varchar('author', { length: 255 }), // kolom author
  year: int('year')                        // kolom year
});
