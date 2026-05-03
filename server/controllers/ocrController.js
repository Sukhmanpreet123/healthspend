const Tesseract = require('tesseract.js')
const fs = require('fs')
const path = require('path')
const PDFParser = require('pdf2json')

const extractTextFromPDF = (filePath) => {
    return new Promise((resolve, reject) => {
        const pdfParser = new PDFParser()
        pdfParser.on('pdfParser_dataReady', (pdfData) => {
            const text = pdfData.Pages.map(page =>
                page.Texts.map(t => decodeURIComponent(t.R[0].T)).join(' ')
            ).join('\n')
            resolve(text)
        })
        pdfParser.on('pdfParser_dataError', (err) => {
            reject(err)
        })
        pdfParser.loadPDF(filePath)
    })
}

const extractText = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' })
        }

        const filePath = req.file.path
        const fileExt = path.extname(req.file.originalname).toLowerCase()

        let extractedText = ''

        if (fileExt === '.pdf') {
            extractedText = await extractTextFromPDF(filePath)
        } else {
            const { data: { text } } = await Tesseract.recognize(filePath, 'eng')
            extractedText = text
        }

        // Delete file after extraction
        fs.unlinkSync(filePath)

        res.status(200).json({
            message: 'Text extracted successfully',
            text: extractedText
        })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

module.exports = { extractText }