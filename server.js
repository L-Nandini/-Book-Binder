require('dotenv').config();
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const booksRouter = require('./routes/books');
const pool = require('./config/db');

const app = express();

// Middleware
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // ✅ Important for handling JSON requests
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// 🏠 Home Route - Fetch Books
app.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM books');
        res.render('index', { books: result.rows });
    } catch (err) {
        console.error('❌ Database query error:', err);
        res.render('index', { books: [] });
    }
});
//about page router
app.get('/about', (req, res) => {
    res.render('about'); // Make sure you have views/about.ejs
});


// 📌 Route to Render Add Book Page
app.get('/add-book', (req, res) => {
    res.render('add-book');  // Ensure you have 'views/add-book.ejs'
});

// ✅ DELETE Route - Delete a Book
app.delete('/books/delete-book/:id', async (req, res) => {
    try {
        const { id } = req.params;
        console.log(`📌 DELETE request received for book ID: ${id}`);

        const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING *', [id]);

        if (result.rowCount === 0) {
            console.log('❌ No book found with this ID');
            return res.status(404).json({ error: 'Book not found' });
        }

        console.log(`✅ Book ${id} deleted successfully`);
        res.status(200).json({ message: 'Book deleted successfully' });

    } catch (err) {
        console.error('❌ Error deleting book:', err.message);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// 📚 Book Routes
app.use('/books', booksRouter);

// 🚀 Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
