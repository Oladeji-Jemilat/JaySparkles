const cartModel = require("../models/cartModel")


//add to cart
const addCart = async (req, res) => {
    const { productId, quantity } = req.body
    const user = req.user._id
    

    try {

         if(productId){
           // cartIncreament()
             res.status(201).json({
            success: true,
            message: "product added!"
        })
        }
        if (!productId || !quantity) {
            return res.status(400).json({
                success: false,
                message: "productId and quantity required!"
            })
        }
        // amount:quantity * productPrice,
        const cartItem = await cartModel.create({ ...req.body, user })
        if (!cartItem) {
            return res.status(400).json({
                success: false,
                message: "product not found!"
            })
        }
        res.status(201).json({
            success: true,
            message: "product added to cart successfully!",
            data:cartItem


        })
  
    } catch (error) {
        console.log(error);

    }

}


const getCarts =async (req, res)=>{
    const user = req.user._id
    try {
        // const carts = cartModel.find({user: req.user._id}).populate(user)
        const cartItems =  await cartModel.find({user})
        if(!cartItems){
            return res.status(400).json({
                success:false,
                message:"no carts found"

            })
        }
         res.status(200).json({
            success: true,
            message: "carts fetched successfully",
            cartItems
        })
    } catch (error) {
        console.log(error);
        
    }
}

const cartIncreament = async (req, res)=>{
    const itemId = req.params.id
    try {
        const cartItem = await cartModel.findById(itemId)
        if(!cartItem){
            return res.status(400).json({
                success:false,
                message:"not found"
            })
        }
        cartItem.quantity +=1
        await cartItem.save()
        res.status(200).json({
            success:true,
            message:"cart increament successful!",
            data:cartItem
        })
    } catch (error) {
        console.log(error);
        
    }
}

const cartDecreament = async (req, res)=>{
    const itemId = req.params.id
    try {
        const cartItem = await cartModel.findById(itemId)
        if(!cartItem){
            return res.status(400).json({
                success:false,
                message:"not found"
            })
        }
        if(cartItem.quantity > 1){
        cartItem.quantity -=1
        await cartItem.save()
        res.status(200).json({
            success:true,
            message:"cart decreament successful!",
            data:cartItem
        })
    }
    } catch (error) {
        console.log(error);
        
    }
}
module.exports = {
    addCart,
    getCarts, 
    cartIncreament,
    cartDecreament
}