const express = require("express")
const {
   insertSampleProducts,
   getProductStats,
   getProductAnalysis,
} = require("../controller/product.controller")

const productRouter = express.Router()

productRouter.post("/add", insertSampleProducts)

productRouter.get("/stats", getProductStats)

productRouter.get("/analysis", getProductAnalysis)

module.exports = productRouter
