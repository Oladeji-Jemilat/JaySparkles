const productModel = require("../models/productModel")

const addProduct =async (req, res)=>{
    console.log();
    
    try {
        const product = await productModel.create(req.body)

        if (!product) {
            return res.status(400).json({
                success: false,
                message: "no product added!"
            })
        }

               res.status(201).json({
                success:true,
                message:"product post successfully!"

 })
    } catch (error) {
        console.log(error);
        
    }

}

//get all user
const getAllProduct = async(req, res) =>{
try {
    const products= await productModel.find()
    if (!products) {
            return res.status(400).json({
                success: false,
                message: "uncompleted!"
            })
        }

        res.status(200).json({
            success: true,
            message: " product fetched!",
            products
        })

} catch (error) {
    console.log(error);
    
}
}

const getSingleProduct = async(req, res)=>{
    const {id} = req.params
    try {
        const product = await productModel.findById(id)
        if(!product){
            return res.status(404).json({
                success:false,
                message:"no product found!"
            })
        }
        res.status(200).json({
            success:true,
            message:"Product founded!",
            product
        })
    } catch (error) {
        console.log(error);
        
    }
}


// const getAllProduct =(res, req)=>{
// res.status(200).json({
//     success:true,
//     message:"All product fetched"

// })
// }
module.exports ={
    addProduct,
    getAllProduct,
    getSingleProduct

}


