const blogModel = require("../models/blogModel")


const createBlog = async (req, res)=>{
try {
    const blog = await blogModel.create(req.body)
    if(!blog){
        return res.status(400).json({
            success: false,
            message:"blog created unsuccessfully!"
        })
    }

    res.status(201).json({
          success: true,
          message:"blog created uccessfully!"
    })
} catch (error) {
    console.log(error)
    
}
}

module.exports = {
    createBlog
}