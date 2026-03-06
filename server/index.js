require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

app.use(cors());
app.use(express.json());

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Forbidden' });
        req.user = user;
        next();
    });
};

// --- AUTH ROUTES ---

// Hospital Registration
app.post('/api/auth/register/hospital', async (req, res) => {
    const { email, password, hospitalName, branchName, fullAddress, city, hospitalType, contactPhone } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const insertUser = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)');
        const userResult = insertUser.run(email, hashedPassword, 'hospital');
        const userId = userResult.lastInsertRowid;

        const insertHospital = db.prepare(`
            INSERT INTO hospitals (user_id, name, branch, address, city, type, phone)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `);
        insertHospital.run(userId, hospitalName, branchName, fullAddress, city, hospitalType, contactPhone);

        const token = jwt.sign({ id: userId, email, role: 'hospital' }, JWT_SECRET);
        res.status(201).json({ token, user: { id: userId, email, role: 'hospital', name: hospitalName } });
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: 'Email already exists or invalid data' });
    }
});

// Freelancer Registration
app.post('/api/auth/register/freelancer', async (req, res) => {
    const { email, password, fullName, specialty, phone } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const insertUser = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)');
        const userResult = insertUser.run(email, hashedPassword, 'freelancer');
        const userId = userResult.lastInsertRowid;

        const insertFreelancer = db.prepare(`
            INSERT INTO freelancers (user_id, name, specialty, phone)
            VALUES (?, ?, ?, ?)
        `);
        insertFreelancer.run(userId, fullName, specialty, phone);

        const token = jwt.sign({ id: userId, email, role: 'freelancer' }, JWT_SECRET);
        res.status(201).json({ token, user: { id: userId, email, role: 'freelancer', name: fullName } });
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: 'Email already exists or invalid data' });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });

        let profile = {};
        if (user.role === 'hospital') {
            profile = db.prepare('SELECT name FROM hospitals WHERE user_id = ?').get(user.id);
        } else {
            profile = db.prepare('SELECT name FROM freelancers WHERE user_id = ?').get(user.id);
        }

        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
        res.json({ token, user: { id: user.id, email: user.email, role: user.role, name: profile.name } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- DATA ROUTES ---

// Get all jobs (for freelancers)
app.get('/api/jobs', authenticateToken, (req, res) => {
    try {
        const jobs = db.prepare(`
            SELECT j.*, h.name as hospital_name, h.city
            FROM jobs j
            JOIN hospitals h ON j.hospital_id = h.id
            WHERE j.status = 'open'
        `).all();
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch jobs' });
    }
});

// Post a job (for hospitals)
app.post('/api/jobs', authenticateToken, (req, res) => {
    if (req.user.role !== 'hospital') return res.status(403).json({ error: 'Only hospitals can post jobs' });

    const { title, description, salary } = req.body;
    try {
        const hospital = db.prepare('SELECT id FROM hospitals WHERE user_id = ?').get(req.user.id);
        const result = db.prepare('INSERT INTO jobs (hospital_id, title, description, salary) VALUES (?, ?, ?, ?)')
            .run(hospital.id, title, description, salary);
        res.status(201).json({ id: result.lastInsertRowid, title, description, salary });
    } catch (error) {
        res.status(500).json({ error: 'Failed to post job' });
    }
});

// Get jobs posted by the logged-in hospital
app.get('/api/jobs/hospital', authenticateToken, (req, res) => {
    if (req.user.role !== 'hospital') return res.status(403).json({ error: 'Only hospitals can view their jobs' });

    try {
        const hospital = db.prepare('SELECT id FROM hospitals WHERE user_id = ?').get(req.user.id);
        const jobs = db.prepare('SELECT * FROM jobs WHERE hospital_id = ?').all(hospital.id);
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch hospital jobs' });
    }
});

// Apply for a job (for freelancers)
app.post('/api/jobs/apply', authenticateToken, (req, res) => {
    if (req.user.role !== 'freelancer') return res.status(403).json({ error: 'Only freelancers can apply' });

    const { jobId } = req.body;
    try {
        const freelancer = db.prepare('SELECT id FROM freelancers WHERE user_id = ?').get(req.user.id);

        // Check if already applied
        const existing = db.prepare('SELECT id FROM applications WHERE job_id = ? AND freelancer_id = ?')
            .get(jobId, freelancer.id);

        if (existing) return res.status(400).json({ error: 'Already applied for this job' });

        const result = db.prepare('INSERT INTO applications (job_id, freelancer_id) VALUES (?, ?)')
            .run(jobId, freelancer.id);

        res.status(201).json({ id: result.lastInsertRowid, status: 'pending' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to apply' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
