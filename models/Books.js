const mongoose = require('mongoose')
const { Schema } = mongoose


const bookSchema = new Schema({
    title: {
        type: String,
        required: [true, "Please enter a title!"]
    },
    author: {
        type: String,
        required: [true, "Author is required"]
    },
    publishedDate: {
        type: Date
    },
    genres: {
        type: [String],
        enum: {
            values: [
                'fantasy',
                'mystery',
                'romance',
                'non-fiction',
                'horror',
                'crime',
                'adventure',
                'action'
            ],
            message: props => `${props.value} is not a supported genre`
        },
        default: ['fantasy'] //  wrap in array
    },
    isbn: {
        type: String,
        unique: [true, " Need to make a  different one "]
    },
    inStock: {
        type: Boolean,
        required: [true, " This is required "],
        default: true
    }
})

const Book = mongoose.model('Book', bookSchema)

module.exports = Book  