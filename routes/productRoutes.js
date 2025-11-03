const express = require("express")
const { addProduct, getAllProduct, getSingleProduct } = require("../controllers/productController")
const productRouter = express.Router()

productRouter.post("/addproduct", addProduct)
productRouter.get("/allproduct", getAllProduct)
productRouter.get("/:id", getSingleProduct)



module.exports = productRouter