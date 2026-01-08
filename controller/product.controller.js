const ProductModel = require("../model/product.model")

const insertSampleProducts = async (req, res) => {
   try {
      console.log("In heree")
      const sampleProducts = [
         {
            name: "Laptop",
            category: "Electronics",
            price: 999,
            inStock: true,
            tags: ["computer", "tech"],
         },
         {
            name: "Smartphone",
            category: "Electronics",
            price: 699,
            inStock: true,
            tags: ["mobile", "tech"],
         },
         {
            name: "Headphones",
            category: "Electronics",
            price: 199,
            inStock: false,
            tags: ["audio", "tech"],
         },
         {
            name: "Running Shoes",
            category: "Sports",
            price: 89,
            inStock: true,
            tags: ["footwear", "running"],
         },
         {
            name: "Coffee Maker",
            category: "Home",
            price: 49,
            inStock: true,
            tags: ["kitchen", "home"],
         },
      ]

      await ProductModel.insertMany(sampleProducts)
         .then((products) => {
            res.status(201).json({
               success: true,
               message: `Inserted ${products.length} products`,
            })
         })
         .catch((err) => {
            res.status(400).json({
               success: false,
               message: "Error in inserting products",
            })
         })
   } catch (e) {
      console.log(e)
      res.status(500).json({
         success: false,
         message: "An error occured. Try again",
      })
   }
}

const getProductStats = async (req, res) => {
   try {
      const result = await ProductModel.aggregate([
         {
            $match: {
               inStock: true,
               price: {
                  $gte: 100,
               },
            },
         },

         {
            $group: {
               _id: "$category",
               avgPrice: {
                  $avg: "$price",
               },
               countt: {
                  $sum: 1,
               },
            },
         },
      ])

      res.status(200).json({
         success: true,
         data: result,
      })
   } catch (e) {
      console.log(e)
      res.status(500).json({
         success: false,
         message: "An error occured. Try again",
      })
   }
}

const getProductAnalysis = async (req, res) => {
   try {
      const result = await ProductModel.aggregate([
         {
            $match: {
               category: "Electronics",
            },
         },

         {
            $group: {
               _id: null,
               totalRevenue: {
                  $sum: "$price",
               },
               averagePrice: {
                  $avg: "$price",
               },
               maxProductPrice: {
                  $max: "$price",
               },
               minProductPrice: {
                  $min: "$price",
               },
            },
         },

         {
            $project: {
               _id: 0,
               totalRevenue: 1,
               averagePrice: 1,
               maxProductPrice: 1,
               minProductPrice: 1,
               priceRange: {
                  $subtract: ["$maxProductPrice", "$minProductPrice"],
               },
            },
         },
      ])

      res.status(200).json({
         success: true,
         data: result,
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
   insertSampleProducts,
   getProductStats,
   getProductAnalysis,
}
