const express = require('express');
const router = express.Router();
const db = require('../db');


// ================= REGISTER =================

router.post('/register', (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const checkUser = 'SELECT * FROM users WHERE email = ?';

    db.query(checkUser, [email], (err, result) => {

        if (err) return res.status(500).json({ message: 'Database Error' });

        if (result.length > 0) {
            return res.status(400).json({ message: 'Email already registered' });
        }

        const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';

        db.query(sql, [name, email, password], (err) => {

            if (err) return res.status(500).json({ message: 'Database Error' });

            return res.status(201).json({ message: 'User Registered Successfully' });
        });
    });
});


// ================= LOGIN =================

router.post('/login', (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and Password are required' });
    }

    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [email], (err, result) => {

        if (err) return res.status(500).json({ message: 'Database Error' });

        if (result.length === 0) {
            return res.status(401).json({ message: 'User not found' });
        }

        if (result[0].password !== password) {
            return res.status(401).json({ message: 'Invalid Password' });
        }

        return res.status(200).json({
            message: 'Login Successful',
            user: result[0]
        });
    });
});

module.exports = router;