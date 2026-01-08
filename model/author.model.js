const mongoose = require("mongoose")

const AuthorModel = new mongoose.Schema({
   name: String,
   category: String,
   price: Number,
   inStock: Boolean,
   tags: [String],
})

module.exports = mongoose.model("Author", AuthorModel)
