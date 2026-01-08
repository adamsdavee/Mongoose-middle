const mongoose = require("mongoose")

const BookModel = new mongoose.Schema({
   title: String,
   authors: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
   },
})

module.exports = mongoose.model("Bookk", BookModel)
