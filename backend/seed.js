require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const InteractionLog = require('./models/InteractionLog');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mentor_mentee_app');

const seedDatabase = async () => {
    try {
        await User.deleteMany();
        await InteractionLog.deleteMany();

        const salt = await bcrypt.genSalt(10);
        const pass = await bcrypt.hash('password123', salt);

        // Create Admin
        await User.create({
            name: 'System Admin',
            email: 'admin@system.com',
            password: pass,
            role: 'Admin'
        });

        // Create Mentors
        const mentor1 = await User.create({ name: 'Dr. John Doe', email: 'john@mentor.com', password: pass, role: 'Mentor' });
        const mentor2 = await User.create({ name: 'Dr. Jane Smith', email: 'jane@mentor.com', password: pass, role: 'Mentor' });

        // Create Students
        await User.create([
            { name: 'Alice Walker', email: 'alice@student.com', password: pass, role: 'Student', year: '1st Year' },
            { name: 'Bob Singer', email: 'bob@student.com', password: pass, role: 'Student', year: '2nd Year' },
            { name: 'Charlie Brown', email: 'charlie@student.com', password: pass, role: 'Student', year: '3rd Year' },
            { name: 'Diana Prince', email: 'diana@student.com', password: pass, role: 'Student', year: '1st Year' }
        ]);

        console.log('Database Seeded Successfully!');
        console.log('You can log in with:');
        console.log('Admin: admin@system.com / password123');
        console.log('Mentor: john@mentor.com / password123');
        console.log('Student: alice@student.com / password123');
        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedDatabase();
