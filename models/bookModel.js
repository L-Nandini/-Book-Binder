const pool = require('../config/db');

const Book = {
    getAllBooks: async () => {
        try {
            const result = await pool.query('SELECT * FROM books');
            return result.rows;
        } catch (err) {
            throw err;
        }
    },

    addBook: async (title, author, coverUrl) => {
        try {
            await pool.query(
                'INSERT INTO books (title, author, cover_url) VALUES ($1, $2, $3)',
                [title, author, coverUrl]
            );
        } catch (err) {
            throw err;
        }
    },

    deleteBook: async (id) => {
        try {
            await pool.query('DELETE FROM books WHERE id = $1', [id]);
        } catch (err) {
            throw err;
        }
    }
};

module.exports = Book;
