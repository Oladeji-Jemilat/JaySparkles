const express = require("express")
const {addCart, getCarts, cartIncreament, cartDecreament} = require ("../controllers/cartConroller")
const isLoggedIn = require("../middlewares/isLoggedIn")

const cartRouter = express.Router()



cartRouter.post("/addcart", isLoggedIn, addCart)
cartRouter.get("/getcarts", isLoggedIn, getCarts)
cartRouter.put("/:id", isLoggedIn, cartIncreament)
cartRouter.put("/decreament/:id", isLoggedIn, cartDecreament)




module.exports= cartRouter