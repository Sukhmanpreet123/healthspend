const pool = require('../models/db')

// Save extracted policy data
const createPolicy = async (req, res) => {
    const { provider, policy_number, annual_limit, deductible, co_pay_percent, covered_treatments, exclusions } = req.body
    try {
        const newPolicy = await pool.query(
            `INSERT INTO policies (user_id, provider, policy_number, annual_limit, deductible, co_pay_percent, covered_treatments, exclusions)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [req.user.id, provider, policy_number, annual_limit, deductible, co_pay_percent, covered_treatments, exclusions]
        )
        res.status(201).json(newPolicy.rows[0])
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Get user's policy
const getPolicy = async (req, res) => {
    try {
        const policy = await pool.query(
            'SELECT * FROM policies WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1',
            [req.user.id]
        )
        if (policy.rows.length === 0) {
            return res.status(404).json({ message: 'No policy found' })
        }
        res.status(200).json(policy.rows[0])
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { createPolicy, getPolicy }