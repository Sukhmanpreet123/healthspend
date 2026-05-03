const pool = require('../models/db')

// Save a new bill
const createBill = async (req, res) => {
    const { policy_id, hospital_name, bill_date, total_amount, covered_amount, out_of_pocket, status } = req.body
    try {
        const newBill = await pool.query(
            `INSERT INTO bills (user_id, policy_id, hospital_name, bill_date, total_amount, covered_amount, out_of_pocket, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [req.user.id, policy_id, hospital_name, bill_date, total_amount, covered_amount, out_of_pocket, status]
        )
        res.status(201).json(newBill.rows[0])
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Get all bills for logged in user
const getBills = async (req, res) => {
    try {
        const bills = await pool.query(
            'SELECT * FROM bills WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        )
        res.status(200).json(bills.rows)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Get single bill
const getBillById = async (req, res) => {
    try {
        const bill = await pool.query(
            'SELECT * FROM bills WHERE id = $1 AND user_id = $2',
            [req.params.id, req.user.id]
        )
        if (bill.rows.length === 0) {
            return res.status(404).json({ message: 'Bill not found' })
        }
        res.status(200).json(bill.rows[0])
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { createBill, getBills, getBillById }