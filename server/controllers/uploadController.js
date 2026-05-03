const multer = require('multer')
const path = require('path')
const fs = require('fs')

// Store file temporarily in local uploads folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/'
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath)
        }
        cb(null, uploadPath)
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname))
    }
})

// Only allow images and PDFs
const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Only JPG, PNG and PDF files are allowed'), false)
    }
}

const upload = multer({ storage, fileFilter })

const uploadFile = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' })
    }
    res.status(200).json({
        message: 'File uploaded successfully',
        filename: req.file.filename,
        path: req.file.path
    })
}

module.exports = { upload, uploadFile }