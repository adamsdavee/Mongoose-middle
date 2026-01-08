const AuthorModel = require("../model/author.model")
const BookModel = require("../model/book.model")

const createAuthor = async (req, res) => {
   try {
      const author = new AuthorModel(req.body)

      await author.save()

      res.status(201).json({
         success: true,
         message: "Author successfully added",
         data: author,
      })
   } catch (e) {
      console.log(e)
      res.status(500).json({
         success: false,
         message: "An error occured. Try again",
      })
   }
}

const createBook = async (req, res) => {
   try {
      const book = await BookModel.create(req.body)

      res.status(201).json({
         success: true,
         message: "Book successfully added",
         data: book,
      })
   } catch (e) {
      console.log(e)
      res.status(500).json({
         success: false,
         message: "An error occured. Try again",
      })
   }
}

const getBookWithAuthor = async (req, res) => {
   try {
      const bookWithAuthor = await BookModel.findById(req.params.id).populate(
         "authors"
      )

      if (!bookWithAuthor) {
         res.status(404).json({
            success: false,
            message: "Book not found",
         })
      }

      res.status(200).json({
         success: true,
         message: "Book found successfully",
         data: bookWithAuthor,
      })
   } catch (e) {
      console.log(e)
      res.status(500).json({
         success: false,
         message: "An error occured. Try again",
      })
   }
}
module.exports = {
   createBook,
   createAuthor,
   getBookWithAuthor,
}
