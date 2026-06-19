require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// JSON Parsing Middleware
app.use(express.json());

// Bonus: Custom Logging Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Serve Static HTML page (Ensure you have an 'index.html' in a 'public' folder)
app.use(express.static('public'));

// GET / - Root Route
app.get('/', (req, res) => {
    res.send("My Week 2 API!");
});

// POST /user - Accepts {name, email}
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Error Handling: 400 for missing data
    if (!name || !email) {
        return res.status(400).send("Error: Name and email are required.");
    }

    res.send(`Hello, ${name}!`);
});

// GET /user/:id - Route Parameter
app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ${id} profile`);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
