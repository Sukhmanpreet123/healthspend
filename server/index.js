const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const pool = require('./models/db')
dotenv.config({ path: '../.env' })

const app = express()


app.use(cors())
app.use(express.json())
const authRoutes = require('./routes/authroutes')
app.use('/api/auth', authRoutes)
const uploadRoutes = require('./routes/uploadRoutes')
app.use('/api/upload', uploadRoutes)
const ocrRoutes = require('./routes/ocrRoutes')
app.use('/api/ocr', ocrRoutes)
const billRoutes = require('./routes/billRoutes')
const policyRoutes = require('./routes/policyRoutes')
app.use('/api/bills', billRoutes)
app.use('/api/policies', policyRoutes)

app.get('/', (req, res) => {
    res.send('HealthSpend API running')
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})