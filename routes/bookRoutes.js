const express = require('express')
const router = express.Router()
const Book = require("../models/Books")




// post
// define the endpoint 
router.post("/book", async (req, res) => {
    // Attempt to create a new Book document in the database
    // req.body contains the data sent by the client 
    try {
        //Create a new book document using the data sent in req.body
        const newBook = await Book.create(req.body)
        /// respond with the http 201 created and the new book
        res.status(201).json(newBook)
        // handle errors
    } catch (error) {
        console.log("Error creating product:", error)
        // respond with the http 201
        res.status(400).json({ error: "failed to create the Book entry", details: error.message })
    }

})
// get
router.get("/book", async (req, res) => {
    try {
        // Find all books in the database
        const foundBooks = await Book.find({})

        // Respond with JSON array of all books
        res.json(foundBooks)
    } catch (error) {
        console.error("Error fetching books:", error)
        res.status(500).json({ error: "Failed to fetch books" })
    }
})

router.get("/book/:bookId", async (req, res) => {
    try {
        // Find book by its MongoDB _id
        const foundBook = await Book.findById(req.params.bookId)

        if (!foundBook) {
            return res.status(404).json({ error: "Book not found" })
        }

        res.json(foundBook)
    } catch (error) {
        console.error("Error fetching book:", error)
        res.status(400).json({ error: "Invalid book ID", details: error.message })
    }
})


//put
router.put('/book/:bookID', async (req, res) => {
    try {
        // Find the book by ID and update it with req.body
        // { new: true } returns the updated document
        const editedBook = await Book.findByIdAndUpdate(req.params.bookId, req.body, { new: true })

        if (!editedBook) {
            return res.status(404).json({ error: "Book not found" })
        }

        res.json(editedBook)
    } catch (error) {
        console.error("Error updating book:", error)
        res.status(400).json({ error: "Failed to update book", details: error.message })
    }
})

// delete
router.delete('/book/:bookID', async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.bookID)
        if (deletedBook) {
            console.log("Book Deleted ", deletedBook.name)
        } else {
            console.log("Could not find the book")
        }

    }
    catch (error) {
        console.error("Error deleting the book", error)
        res.status(400).json({ error: "Failed to delete Book", details: error.message })
    }

})

module.exports = router