const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todo');

const app = express();

app.use(cors({ 
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', 
    credentials: true 
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// simple public route
app.get('/', (req, res) => res.json({ message: 'API OK' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));