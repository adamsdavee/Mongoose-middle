const mongoose = require("mongoose")

const ProductModel = new mongoose.Schema({
   name: String,
   category: String,
   price: Number,
   inStock: Boolean,
   tags: [String],
})

module.exports = mongoose.model("Product", ProductModel)
