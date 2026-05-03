const express = require('express')
const router = express.Router()
const { extractText } = require('../controllers/ocrController')
const { upload } = require('../controllers/uploadController')
const protect = require('../middleware/authMiddleware')

router.post('/', protect, upload.single('file'), extractText)

module.exports = router