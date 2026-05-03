const express = require('express')
const router = express.Router()
const { createPolicy, getPolicy } = require('../controllers/policyController')
const protect = require('../middleware/authMiddleware')

router.post('/', protect, createPolicy)
router.get('/', protect, getPolicy)

module.exports = router