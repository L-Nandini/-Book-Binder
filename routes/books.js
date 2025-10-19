const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// 🔹 Route to Handle Adding a New Book
router.post('/add', async (req, res) => {
    try {
        const { title, author, rating, read_date, notes, cover_url } = req.body;

        // Ensure required fields are present
        if (!title || !author || !rating || !read_date) {
            return res.status(400).send("⚠️ All required fields must be filled!");
        }

        // Insert into database
        const query = `
            INSERT INTO books (title, author, rating, read_date, notes, cover_url) 
            VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`;
        const values = [title, author, rating, read_date, notes, cover_url];

        await pool.query(query, values);
        res.redirect('/');
    } catch (err) {
        console.error('❌ Error adding book:', err.message);
        res.status(500).send("❌ Server Error - Could not add book");
    }
});

// 📌 Delete Book Route (For Form Submission)
router.post('/delete/:id', async (req, res) => {
    try {
        const bookId = req.params.id;
        await pool.query('DELETE FROM books WHERE id = $1', [bookId]);
        res.redirect('/');
    } catch (err) {
        console.error('❌ Error deleting book:', err.message);
        res.status(500).send("❌ Server Error - Could not delete book");
    }
});

// 📌 Delete Book Route (For AJAX Requests)
router.delete('/delete/:id', async (req, res) => {
    try {
        const bookId = req.params.id;
        const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING *', [bookId]);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Book not found" });
        }

        res.status(200).json({ message: "✅ Book deleted successfully" });
    } catch (err) {
        console.error('❌ Error deleting book:', err.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
