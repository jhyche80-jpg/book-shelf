require('dotevn').config()
const mongoose = require('mongoose')

const URI = process.env.MONGODB_URL


function Connection() {
    mongoose.connect(URI)
        .then(() => console.log('Successfully connected to MongoDB!'))
        .catch((error) => console.error('connection error', error))

}

module.exports = Connection()