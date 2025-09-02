import express from 'express';
import { drizzle } from 'drizzle-orm/mysql2';
import { eq } from 'drizzle-orm';
import mysql from 'mysql2/promise';

import { books } from './db/schema/schema.js';

const app = express();
const PORT = 3000;
app.use(express.json());

mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'MyNewPassword123!',
  database: 'books',
  port: 3306
}).then(connection => {
  const db = drizzle(connection);

  app.post('/book/add', async function (req, res) {
    const { id, name, author, year } = req.body;

    await db.insert(books).values({
      id: id, name: name, author: author, year: year
    });

    res.json({
      message: 'Data berhasil masuk',

    })
  });

  app.get('/books', async function (req, res) {
    const bookData = await db.select().from(books);

    res.json({
      data: bookData
    })
  })

  app.get('/books/:bookId', async function (req, res) {
    const { bookId } = req.params;
    const bookData = await db.select().from(books).where(eq(books.id, bookId));

    res.json({
      data: bookData
    })
  })

  app.put('/books/:bookId', async function (req, res) {
    const { bookId } = req.params;
    const { id, name, author, year } = req.body;

    const bookData = await db.update(books).set({
      id, name, author, year
    }).where(eq(books.id, bookId));

    res.json({
      message: 'Data berhasil update',
      data: bookData
    })
  })

  app.delete('/books/:bookId', async function (req, res) {
    const { bookId } = req.params;
    const bookData = await db.delete(books).where(eq(books.id, bookId));

    res.json({
      message: 'Data berhasil dihapus',
      data: bookData
    })
  })

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});