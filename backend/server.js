const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/mentors', require('./routes/mentors'));
app.use('/api/students', require('./routes/students'));
app.use('/api/logs', require('./routes/logs'));
app.use('/api/reports', require('./routes/reports'));

app.get('/', (req, res) => res.send('API is running with Supabase...'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 API Server running on port ${PORT}`);
});
