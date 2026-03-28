const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');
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

app.get('/', (req, res) => res.send('API is running...'));

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        console.log('Attempting to connect to Local MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 3000
        });
        console.log('✅ Connected to Local MongoDB');
    } catch (err) {
        console.warn('\n⚠️ Local MongoDB connection failed. Booting In-Memory Testing Database instead so you can run the app without installing MongoDB...\n');
        try {
            const mongoServer = await MongoMemoryServer.create();
            const mongoUri = mongoServer.getUri();
            await mongoose.connect(mongoUri);
            console.log('✅ Connected to In-Memory Testing Database');
        } catch (memErr) {
            console.error('Failed to boot memory server:', memErr);
        }
    }

    app.listen(PORT, () => {
        console.log(`🚀 API Server running on port ${PORT}`);
    });
}

startServer();
