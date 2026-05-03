const { Pool } = require('pg')
const dotenv = require('dotenv')

dotenv.config({ path: '../.env' })

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

pool.connect()
    .then(() => console.log('Database connected successfully'))
    .catch((err) => console.error('Database connection error', err))

module.exports = pool