const mongoose = require("mongoose")


const cartSchema = new mongoose.Schema({
    image: {
        type: String,
        // requir
        // ed: true
    },
    name: {
        type: String,
        // required: true
    },
    category: {
        type: String
    },
    productPrice: {
        type: Number
    },
 amount:{
        type:Number
    },
  quantity:{
     type:Number
  },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }

})

const cartModel = mongoose.model("carts",cartSchema)
module.exports = cartModel