const mongoose = require("mongoose")

const AuthorModel = new mongoose.Schema({
   name: String,
   bio: String,
})

module.exports = mongoose.model("Author", AuthorModel)
