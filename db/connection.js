// Load environment variables
require('dotenv').config() //  fixed typo

const mongoose = require('mongoose')

// Get MongoDB connection string from .env
const URI = process.env.MONGODB_URL

// Function to connect to MongoDB
function connectDB() {
    mongoose.connect(URI)
        .then(() => console.log(' Successfully connected to MongoDB!'))
        .catch((error) => console.error(' MongoDB connection error:', error))
}

// Export the function, do not call it here
module.exports = connectDB