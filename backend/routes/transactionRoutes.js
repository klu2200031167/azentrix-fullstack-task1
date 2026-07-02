const express = require('express');
const router = express.Router();
const db = require('../db');

// Add Transaction
router.post('/add', (req, res) => {

    const {
        user_id,
        type,
        category,
        amount,
        transaction_date
    } = req.body;

    const sql = `
        INSERT INTO transactions
        (user_id, type, category, amount, transaction_date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [user_id, type, category, amount, transaction_date],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: 'Database Error'
                });
            }

            res.status(201).json({
                message: 'Transaction Added'
            });
        }
    );
});

// Get Transactions
router.get('/:userId', (req, res) => {

    const userId = req.params.userId;

    const sql =
        'SELECT * FROM transactions WHERE user_id = ? ORDER BY id DESC';

    db.query(sql, [userId], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Database Error'
            });
        }

        res.json(result);
    });
});

// Update Transaction
router.put('/:id', (req, res) => {

    const id = req.params.id;

    const {
        type,
        category,
        amount,
        transaction_date
    } = req.body;

    const sql = `
        UPDATE transactions
        SET
            type=?,
            category=?,
            amount=?,
            transaction_date=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            type,
            category,
            amount,
            transaction_date,
            id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Database Error'
                });
            }

            res.json({
                message: 'Transaction Updated'
            });
        }
    );
});

// Delete Transaction
router.delete('/:id', (req, res) => {

    const id = req.params.id;

    db.query(
        'DELETE FROM transactions WHERE id=?',
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Database Error'
                });
            }

            res.json({
                message: 'Transaction Deleted'
            });
        }
    );
});

module.exports = router;