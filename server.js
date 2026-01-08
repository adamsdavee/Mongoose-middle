const express = require("express")
const connectToMongoDB = require("./database/db")
const productRouter = require("./routes/product.route")
const bookRouter = require("./routes/book.route")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000

// Connect to DB
connectToMongoDB()

app.use(express.json())

app.use("/api/products", productRouter)
app.use("/reference", bookRouter)

app.get("/", (req, res) => {
   res.send("It is working!")
})

app.listen(PORT, () => {
   console.log(`Server listening at http://localhost:${PORT}`)
})
