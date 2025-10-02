const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require('./routes/auth');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);

// simple public route
app.get('/', (req, res) => res.json({ message: 'API OK' }));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));