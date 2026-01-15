// Load environment variables from a .env file
require('dotenv').config()

// Get the PORT number from environment variables
const PORT = process.env.PORT

// Import Express
const express = require('express')
const app = express()

// Import  MongoDB connection function
const Connect = require("./db/connection")

// Import  book routes
const bookRouter = require("./routes/bookRoutes")


Connect()


// Middleware

app.use(express.json()) // Parse JSON bodies from incoming requests
app.use(express.urlencoded({ extended: true })) // Parse URL-encoded bodies (form submissions)


// Routes

app.use('/books', bookRouter)
// Mounts the bookRouter at /books


app.get('/', (req, res) => {
    // Root route
    res.send('<h1>Welcome friend</h1>')
})


// Start the server

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
    console.log(`Book routes available at http://localhost:${PORT}/books/book`)
})

