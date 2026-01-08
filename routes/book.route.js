const express = require("express")
const {
   createBook,
   createAuthor,
   getBookWithAuthor,
} = require("../controller/book.controller")

const bookRouter = express.Router()

bookRouter.post("/author", createAuthor)

bookRouter.post("/book", createBook)

bookRouter.get("/book/:id", getBookWithAuthor)

module.exports = bookRouter
